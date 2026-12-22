// Kaspa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjQyLjQgNDIuNCAxMTIuMiAxMTIuMSI+PGNpcmNsZSBjeD0iOTguNTIiIGN5PSI5OC40MyIgcj0iNDEuMDMiIGZpbGw9IiNmZmYiLz48cGF0aCBmaWxsPSIjNmZjN2JhIiBkPSJNMTQ5LjQyIDc2LjM0YTU3IDU3IDAgMCAwLTEyLjMyLTE4LjEyYy01LjA4LTUuMS0xMS42MS04LjkxLTE4LjM4LTExLjcxLTYuNTEtMi43MS0xMy43OC00LjA3LTIxLjI4LTQuMDdzLTE1LjIxLjI3LTIxLjcyIDIuOThjLTYuNzYgMi44LTEyLjQyIDguMTItMTcuNTEgMTMuMjJTNDcuMTkgNjkuMTUgNDQuMzkgNzUuOWMtMi43MSA2LjUzLTEuODMgMTQuNDgtMS44MyAyMS45OXMuNTUgMTQuODUgMy4yNiAyMS4zOGMyLjggNi43NiA4LjUyIDExLjU0IDEzLjYgMTYuNjQgNS4xIDUuMSA5LjcxIDExLjE4IDE2LjQ3IDEzLjk4IDYuNTMgMi43MSAxNC4wNCA0LjU1IDIxLjU0IDQuNTVzMTQuODctMi4yMiAyMS40LTQuOTRhNTYgNTYgMCAwIDAgMTcuOTYtMTIuMjcgNTYgNTYgMCAwIDAgMTIuMDEtMTguMDhjMi43LTYuNTEgNS43OS0xMy43NiA1Ljc5LTIxLjI2cy0yLjQ4LTE1LTUuMTktMjEuNTNabS0zNi4yNiA1My40OS0xMS44OC0xLjc1IDMuMzktMjMtMjQuODcgMTkuMTYtNy4zMi05LjU2IDIxLjgyLTE2LjgtMjEuODItMTYuODEgNy4zMi05LjU2IDI0Ljg3IDE5LjE2LTMuMzktMjIuOTkgMTEuODgtMS43NyA0LjczIDMxLjk4LTQuNzMgMzEuOTZaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iNDIuNCA0Mi40IDExMi4yIDExMi4xIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xNDkuNCA3Ni4zYTU2IDU2IDAgMCAwLTEyLjMtMTggNTYgNTYgMCAwIDAtMzkuNy0xNS45Yy03LjUgMC0xNS4yLjMtMjEuNyAzYTU3IDU3IDAgMCAwLTE3LjUgMTMuMmMtNSA1LjEtMTEgMTAuNS0xMy44IDE3LjMtMi43IDYuNS0xLjggMTQuNS0xLjggMjJzLjUgMTQuOCAzLjIgMjEuNGMyLjggNi43IDguNSAxMS41IDEzLjYgMTYuNnM5LjcgMTEuMiAxNi41IDE0YzYuNSAyLjcgMTQgNC41IDIxLjUgNC41czE0LjktMi4yIDIxLjQtNC45YTU2IDU2IDAgMCAwIDMwLTMwLjRjMi43LTYuNSA1LjgtMTMuNyA1LjgtMjEuMnMtMi41LTE1LTUuMi0yMS41Wm0tMzYuMiA1My41LTEyLTEuNyAzLjUtMjMtMjQuOSAxOS4xLTcuMy05LjUgMjEuOC0xNi44TDcyLjUgODFsNy4zLTkuNiAyNC45IDE5LjItMy40LTIzIDExLjktMS44IDQuNyAzMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type KaspaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kaspa, brand colour #6FC7BA. */
export function KaspaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kaspa", style, ...props }: KaspaLogoProps) {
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

export default KaspaLogo;
