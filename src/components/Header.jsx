import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../assets/app-icon.webp';
import { toggleTheme } from '../motion/theme.js';
import { ROUTES } from '../routes.js';
import { Icon } from './Icon.jsx';

const LINKS = ROUTES.filter(({ nav }) => nav);

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="BYNOX home">
      <img className="brand-icon" src={logo} alt="" width="34" height="34" />
      <span>
        <span className="brand-name">BYNOX</span>
        <span className="brand-sub">Security Ecosystem</span>
      </span>
    </Link>
  );
}

/** A soft highlight that glides from link to link with the pointer. */
function glide({ target, currentTarget, pointerType }) {
  const link = target.closest('a');
  if (!link || pointerType === 'touch') return;
  const { style } = currentTarget;
  style.setProperty('--x', `${link.offsetLeft}px`);
  style.setProperty('--w', `${link.offsetWidth}px`);
  currentTarget.dataset.glide = '';
}
const rest = ({ currentTarget }) => delete currentTarget.dataset.glide;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sheet = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menu.current?.focus();
    };
    const onClick = (e) => {
      if (!sheet.current?.contains(e.target) && !menu.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  return (
    <>
      <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
        <div className="wrap header-inner">
          <Brand />
          <nav className="nav-links" aria-label="Main" onPointerOver={glide} onPointerLeave={rest}>
            <span className="nav-glide" aria-hidden="true" />
            {LINKS.map(({ path, label }) => (
              <NavLink key={path} to={path}>
                {label}
              </NavLink>
            ))}
          </nav>
          <button className="theme-btn" type="button" aria-label="Switch between dark and light theme" onClick={(e) => toggleTheme(e.currentTarget)}>
            <Icon name="moon" className="icon ic-moon" />
            <Icon name="sun" className="icon ic-sun" />
          </button>
          <button
            className="menu-btn"
            type="button"
            ref={menu}
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'x' : 'menu'} />
          </button>
        </div>
      </header>

      <nav className={open ? 'nav-sheet glass-strong glass open' : 'nav-sheet glass-strong glass'} id="nav-sheet" aria-label="Menu" ref={sheet}>
        {LINKS.map(({ path, label, icon }, i) => (
          <NavLink key={path} to={path} style={{ '--i': i }} onClick={() => setOpen(false)}>
            <Icon name={icon} />
            {label}
          </NavLink>
        ))}
        <p className="sheet-note">Offline-first · Privacy by design</p>
      </nav>
    </>
  );
}
