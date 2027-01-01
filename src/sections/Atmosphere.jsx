export function Atmosphere() {
  return (
    <div className="atmo" aria-hidden="true">
      {/* The still layers come first, so they share one layer under the moving glows */}
      <div className="atmo-noise"></div>
      <div className="atmo-grid"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
    </div>
  );
}
