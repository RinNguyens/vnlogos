// UnoCSS logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPnVub2NzczwvdGl0bGU+PHBhdGggZmlsbD0iIzg1ODU4NSIgZD0iTTEzNy4xNzYgMTk1LjkyN2MwLTMyLjgxMyAyNi42LTU5LjQxMiA1OS40MTItNTkuNDEyUzI1NiAxNjMuMTE0IDI1NiAxOTUuOTI3YzAgMzIuODEyLTI2LjYgNTkuNDEyLTU5LjQxMiA1OS40MTJzLTU5LjQxMi0yNi42LTU5LjQxMi01OS40MTIiLz48cGF0aCBmaWxsPSIjY2NjIiBkPSJNMTM3LjE3NiA1OS40MTJDMTM3LjE3NiAyNi42IDE2My43NzYgMCAxOTYuNTg4IDBTMjU2IDI2LjYgMjU2IDU5LjQxMnY1My40NzFjMCAzLjI4LTIuNjYgNS45NDEtNS45NDEgNS45NDFIMTQzLjExN2E1Ljk0IDUuOTQgMCAwIDEtNS45NDEtNS45NHoiLz48cGF0aCBmaWxsPSIjNGQ0ZDRkIiBkPSJNMTE4LjgyNCAxOTUuOTI3YzAgMzIuODEyLTI2LjYgNTkuNDEyLTU5LjQxMiA1OS40MTJTMCAyMjguNzQgMCAxOTUuOTI3di01My40N2E1Ljk0IDUuOTQgMCAwIDEgNS45NDEtNS45NDJoMTA2Ljk0MmE1Ljk0IDUuOTQgMCAwIDEgNS45NDEgNS45NDF6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPnVub2NzczwvdGl0bGU+PHBhdGggZmlsbD0iIzg1ODU4NSIgZD0iTTEzNy4xNzYgMTk1LjkyN2MwLTMyLjgxMyAyNi42LTU5LjQxMiA1OS40MTItNTkuNDEyUzI1NiAxNjMuMTE0IDI1NiAxOTUuOTI3YzAgMzIuODEyLTI2LjYgNTkuNDEyLTU5LjQxMiA1OS40MTJzLTU5LjQxMi0yNi42LTU5LjQxMi01OS40MTIiLz48cGF0aCBmaWxsPSIjY2NjIiBkPSJNMTM3LjE3NiA1OS40MTJDMTM3LjE3NiAyNi42IDE2My43NzYgMCAxOTYuNTg4IDBTMjU2IDI2LjYgMjU2IDU5LjQxMnY1My40NzFjMCAzLjI4LTIuNjYgNS45NDEtNS45NDEgNS45NDFIMTQzLjExN2E1Ljk0IDUuOTQgMCAwIDEtNS45NDEtNS45NHoiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMTE4LjgyNCAxOTUuOTI3YzAgMzIuODEyLTI2LjYgNTkuNDEyLTU5LjQxMiA1OS40MTJTMCAyMjguNzQgMCAxOTUuOTI3di01My40N2E1Ljk0IDUuOTQgMCAwIDEgNS45NDEtNS45NDJoMTA2Ljk0MmE1Ljk0IDUuOTQgMCAwIDEgNS45NDEgNS45NDF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuODYgMTguNGE1LjU3IDUuNTcgMCAxIDEgMTEuMTQgMCA1LjU3IDUuNTcgMCAwIDEtMTEuMTQgMG0wLTEyLjhBNS41NyA1LjU3IDAgMSAxIDI0IDUuNjAydjUuMDEzYS41NTcuNTU3IDAgMCAxLS41NTcuNTU3SDEzLjQxN2EuNTU3LjU1NyAwIDAgMS0uNTU3LS41NTd6bS0xLjcyIDEyLjhBNS41NyA1LjU3IDAgMSAxIDAgMTguNHYtNS4wMTRhLjU1Ny41NTcgMCAwIDEgLjU1Ny0uNTU3aDEwLjAyNmEuNTU3LjU1NyAwIDAgMSAuNTU3LjU1N3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type UnocssLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** UnoCSS, brand colour #333333. */
export function UnocssLogo({ size = 48, variant = "icon", color = "currentColor", alt = "UnoCSS", style, ...props }: UnocssLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default UnocssLogo;
