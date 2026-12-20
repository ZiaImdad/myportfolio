import React from "react";

// Brand mark geometry (100-unit box), identical to the exported logo files.
export const Z_PATH = "M12 12H88V26L34 74H88V88H12V74L66 26H12Z";
export const X_TOP = "M15.94 29.5H37.94L47.37 37.88L36.37 47.66Z";
export const X_BOTTOM = "M84.06 70.5H62.06L52.63 62.12L63.63 52.34Z";

export function Mark({ size = 36, z = "#FFFFFF", x = "#22D3EE", title }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={X_TOP} fill={x} />
      <path d={X_BOTTOM} fill={x} />
      <path d={Z_PATH} fill={z} />
    </svg>
  );
}

const SUB = "TECHNOLOGIES".split("");

// Horizontal lockup. tone="dark" = for dark backgrounds, "light" = for light backgrounds.
export function Logo({ tone = "dark", size = 34 }) {
  const dark = tone === "dark";
  return (
    <span className={`logo logo--${tone}`} style={{ "--logo-size": `${size}px` }}>
      <Mark size={size} z={dark ? "#FFFFFF" : "#101B35"} x={dark ? "#22D3EE" : "#2563EB"} />
      <span className="logo__text">
        <span className="logo__name">ZORVEXA</span>
        <span className="logo__sub" aria-hidden="true">
          {SUB.map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </span>
        <span className="sr-only">Technologies</span>
      </span>
    </span>
  );
}
