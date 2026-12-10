// Serverless logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNCI+PHBhdGggZmlsbD0iI2YyNmQ2MSIgZD0iTTAgMTYxLjIwMmg0NS4zMTJsLTE0LjAzOSA0Mi4zOTZIMHpNMCA4MC42aDcybC0xNC4wMzYgNDIuMzk2SDB6TTAgMGg5OC42OTJsLTE0LjA0IDQyLjM5NUgwem0xNDMuMzQ5IDBIMjU2djQyLjM5NUgxMjkuMzEyek0xMTYuNjYgODAuNkgyNTZ2NDIuMzk3SDEwMi42MjJ6bS0yNi42OSA4MC42MDJIMjU2djQyLjM5Nkg3NS45MzN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAxNy41N2g0LjI0OGwtMS4zMTYgMy45NzRIMHptMC03LjU1N2g2Ljc1bC0xLjMxNiAzLjk3NEgwem0wLTcuNTU3aDkuMjUyTDcuOTM2IDYuNDMxSDB6bTEzLjQ0IDBIMjR2My45NzVIMTIuMTIzek05LjYyIDEzLjk4N2wxLjMxNy0zLjk3NEgyNHYzLjk3NHpNOC40MzYgMTcuNTdIMjR2My45NzVINy4xMTlaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ServerlessLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Serverless, brand colour #FD5750. */
export function ServerlessLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Serverless", style, ...props }: ServerlessLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default ServerlessLogo;
