/**
 * Turns a Lottie file into SVG nodes and works out how they look at any frame.
 * It knows the parts that BYNOX files use: shape layers with paths, rectangles, ellipses, solid fills and strokes,
 * trim paths, parents and eased keyframes. Anything else stops the build with an error instead of drawing wrongly.
 */

/** The height of a cubic Bézier easing curve at x. */
function ease(x, x1, y1, x2, y2) {
  const curve = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 24; i++) {
    const middle = (low + high) / 2;
    if (curve(middle, x1, x2) < x) low = middle;
    else high = middle;
  }
  return curve(low, y1, y2);
}

function valueAt({ a, k }, frame) {
  if (!a) return [k].flat();
  const from = k.findLast(({ t }) => t <= frame) ?? k[0];
  const to = k[k.indexOf(from) + 1];
  if (!to || from.h || frame <= from.t) return from.s;
  const x = (frame - from.t) / (to.t - from.t);
  return from.s.map((start, i) => start + (to.s[i] - start) * ease(x, from.o.x[i], from.o.y[i], from.i.x[i], from.i.y[i]));
}

const transform = ({ p, r, s, a }, frame) => {
  const [x, y] = valueAt(p, frame);
  const [sx, sy] = valueAt(s, frame);
  const [ax, ay] = valueAt(a, frame);
  return `translate(${x} ${y}) rotate(${valueAt(r, frame)[0]}) scale(${sx / 100} ${sy / 100}) translate(${-ax} ${-ay})`;
};
const opacity = ({ o }, frame) => valueAt(o, frame)[0] / 100;
const color = ({ c }) => `rgb(${c.k.slice(0, 3).map((part) => Math.round(part * 255))})`;

const OUTLINES = {
  sh({ ks: { k } }) {
    const point = (i, handle) => k.v[i].map((value, axis) => value + (handle?.[i][axis] ?? 0));
    const turns = k.v.map((_, i) => i).slice(k.c ? 0 : 1);
    if (k.c) turns.push(turns.shift());
    const last = k.v.length - 1;
    const curves = turns.map((i) => `C${point(i === 0 ? last : i - 1, k.o)} ${point(i, k.i)} ${point(i)}`);
    return ['path', { d: `M${point(0)}${curves.join('')}${k.c ? 'Z' : ''}` }];
  },
  el: ({ p, s }) => ['ellipse', { cx: p.k[0], cy: p.k[1], rx: s.k[0] / 2, ry: s.k[1] / 2 }],
  rc: ({ p, s, r }) => ['rect', { x: p.k[0] - s.k[0] / 2, y: p.k[1] - s.k[1] / 2, width: s.k[0], height: s.k[1], rx: r.k }],
};

const PAINTS = {
  fl: (item) => [{ fill: color(item) }, (frame) => ({ fillOpacity: opacity(item, frame) })],
  st: (item) => [
    { fill: 'none', stroke: color(item), strokeWidth: item.w.k, strokeLinecap: 'round', strokeLinejoin: 'round' },
    (frame) => ({ strokeOpacity: opacity(item, frame) }),
  ],
};

/** The stroke is drawn from its start to `e` percent. */
const trim = (item) => (frame) => {
  const end = valueAt(item.e, frame)[0] / 100;
  return { strokeDasharray: end < 1 ? `${end} 2` : 'none', visibility: end > 0 ? 'visible' : 'hidden' };
};

/** A node is { tag, fixed attributes, at(frame) => changing attributes, children }. Lottie lists the top item first. */
function group({ it }) {
  const place = it.find(({ ty }) => ty === 'tr');
  const paint = it.find(({ ty }) => ty in PAINTS);
  const cut = it.find(({ ty }) => ty === 'tm');
  const children = it.flatMap((item) => {
    if (item.ty === 'gr') return group(item);
    if (item.ty in OUTLINES) {
      const [tag, shape] = OUTLINES[item.ty](item);
      const [fixed, paintAt] = PAINTS[paint.ty](paint);
      const cutAt = cut && trim(cut);
      return {
        tag,
        fixed: { ...shape, ...fixed, ...(cut && { pathLength: 1 }) },
        at: (frame) => ({ ...paintAt(frame), ...cutAt?.(frame) }),
        children: [],
      };
    }
    if (![place, paint, cut].includes(item)) throw new Error(`This Lottie part is not supported: ${item.ty}`);
    return [];
  });
  return {
    tag: 'g',
    fixed: {},
    at: (frame) => ({ transform: transform(place, frame), opacity: opacity(place, frame) }),
    children: children.reverse(),
  };
}

export function readLottie({ layers, w, h, fr, op, markers }) {
  const nodes = layers.map((layer) => {
    if (layer.ty !== 4) throw new Error(`This Lottie layer is not supported: ${layer.nm}`);
    const parent = layers.find(({ ind }) => ind === layer.parent);
    return {
      tag: 'g',
      fixed: {},
      at: (frame) => ({
        transform: `${parent ? transform(parent.ks, frame) : ''}${transform(layer.ks, frame)}`,
        opacity: frame >= layer.ip && frame < layer.op ? opacity(layer.ks, frame) : 0,
      }),
      children: layer.shapes.map(group).reverse(),
    };
  });
  return { nodes: nodes.reverse(), viewBox: `0 0 ${w} ${h}`, fps: fr, end: op, loopFrom: markers.find(({ cm }) => cm === 'idle').tm };
}
