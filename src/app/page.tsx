export default function HomePage() {
  return (
    <main id="main-content" className="site-shell home-content">
      <section className="hero" aria-labelledby="home-title">
        <p className="eyebrow">Bynox Ecosystem</p>
        <h1 id="home-title">The Bynox ecosystem, in one place.</h1>
        <p className="hero-copy">
          Find product information, documentation, downloads, and support for
          Bynox products.
        </p>
        <a className="button" href="#site-purpose-title">
          Explore this site
        </a>
      </section>

      <section className="intro-section" aria-labelledby="site-purpose-title">
        <h2 id="site-purpose-title">A public home for Bynox</h2>
        <p>
          This website helps people discover Bynox products and find the
          information and resources they need.
        </p>
      </section>
    </main>
  );
}
