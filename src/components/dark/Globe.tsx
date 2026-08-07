import React from "react";

/**
 * The sourcing band's globe.
 *
 * The reference site renders this as a WebGL canvas driven by three.js. That's
 * a heavy dependency for one decorative element, so this is a pure-CSS stand-in:
 * a lit sphere, two counter-rotating meridian rings, and gold pins that orbit
 * with them. Same silhouette and motion, no 3D runtime.
 *
 * Decorative only — hidden from assistive tech. The city/origin chips beneath
 * it carry the actual information.
 */
const Globe: React.FC = () => (
  <div
    className="relative mx-auto aspect-square w-full max-w-[440px]"
    aria-hidden
  >
    {/* Ambient glow */}
    <div
      className="absolute inset-0 rounded-full blur-3xl"
      style={{ backgroundColor: "rgb(var(--d-accent) / 0.12)" }}
    />

    {/* Sphere */}
    <div
      className="absolute inset-[8%] overflow-hidden rounded-full"
      style={{
        backgroundImage:
          "radial-gradient(circle at 32% 28%, rgb(var(--d-accent) / 0.22) 0%, rgba(12,18,20,0.95) 55%, rgb(8,8,8) 100%)",
        boxShadow:
          "inset 0 0 60px rgba(0,0,0,0.9), 0 0 60px rgb(var(--d-accent) / 0.18)",
        border: "1px solid rgb(var(--d-accent) / 0.25)",
      }}
    >
      {/* Latitude lines */}
      {[22, 38, 50, 62, 78].map((top) => (
        <span
          key={top}
          className="absolute inset-x-0 h-px"
          style={{ top: `${top}%`, backgroundColor: "rgb(var(--d-accent) / 0.13)" }}
        />
      ))}

      {/* Longitude lines, drawn as squashed ellipses so they read as curvature */}
      {[18, 34, 50, 66, 82].map((width) => (
        <span
          key={width}
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 rounded-[50%] border-x"
          style={{ width: `${width}%`, borderColor: "rgb(var(--d-accent) / 0.13)" }}
        />
      ))}
    </div>

    {/* Two counter-rotating orbit rings with a pin riding each one */}
    <div className="animate-orbit absolute inset-0">
      <span
        className="absolute inset-0 rounded-full border"
        style={{ borderColor: "rgb(var(--d-accent) / 0.22)" }}
      />
      <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgb(var(--d-accent-bright))] shadow-[0_0_12px_rgb(var(--d-accent-bright) / 0.9)]" />
      <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[rgb(var(--d-accent))] shadow-[0_0_10px_rgb(var(--d-accent) / 0.8)]" />
    </div>

    <div className="animate-orbit-reverse absolute inset-[14%]">
      <span
        className="absolute inset-0 rounded-full border"
        style={{ borderColor: "rgb(var(--d-accent) / 0.16)" }}
      />
      <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[rgb(var(--d-accent-bright))] shadow-[0_0_10px_rgb(var(--d-accent-bright) / 0.8)]" />
      <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[rgb(var(--d-accent))] shadow-[0_0_8px_rgb(var(--d-accent) / 0.7)]" />
    </div>
  </div>
);

export default Globe;
