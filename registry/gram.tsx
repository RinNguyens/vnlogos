// Gram logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzMwYTFmNSIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTEyNiA2N2MtNi45IDAtMzYuNiAwLTM5LjcgMXEtNC4yIDEuNC03LjUgNC4xYy0yLjUgMi4xLTQuNCA1LTguMSAxMC44bC0xNi40IDI1LjVhMjMgMjMgMCAwIDAtNCA3LjdxLS40IDIuNy41IDUuM2MuOCAxLjkgMi40IDMuNSA1LjYgNi43bDYxIDYxYzIuOCAyLjggNC4zIDQuMiA2IDQuNyAxLjMuNSAzIC41IDQuMyAwIDEuNy0uNSAzLjEtMiA2LTQuOGw2MS02MC45YzMuMi0zLjIgNC44LTQuOCA1LjUtNi43cTEtMi42LjYtNS4zYy0uMy0yLTEuNi0zLjktNC03LjdsLTE2LjQtMjUuNWMtMy44LTUuOC01LjYtOC43LTguMS0xMC44YTIyIDIyIDAgMCAwLTcuNS00Yy0zLjEtMS0zMi0xLTM4LjktMW0xMS43IDIzLjhhMi40IDIuNCAwIDAgMSA0LjYgMGw1LjQgMTQuNnEuNSAxLjMgMS45IDEuOWwxNC42IDUuNGMyLjEuOCAyLjEgMy43IDAgNC41bC0xNC42IDUuNHEtMS40LjYtMiAybC01LjMgMTQuNmEyLjQgMi40IDAgMCAxLTQuNiAwbC01LjQtMTQuN3EtLjUtMS4yLTEuOS0xLjlsLTE0LjYtNS40YTIuNCAyLjQgMCAwIDEgMC00LjVsMTQuNi01LjRxMS40LS41IDEuOS0yeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI1MCAyNTAiPjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMTI1YTEyNSAxMjUgMCAxIDAgMjUwIDAgMTI1IDEyNSAwIDEgMC0yNTAgMG0xMjYtNThjLTYuOSAwLTM2LjYgMC0zOS43IDFxLTQuMiAxLjQtNy41IDQuMWMtMi41IDIuMS00LjQgNS04LjEgMTAuOGwtMTYuNCAyNS41YTIzIDIzIDAgMCAwLTQgNy43cS0uNCAyLjcuNSA1LjNjLjggMS45IDIuNCAzLjUgNS42IDYuN2w2MSA2MWMyLjggMi44IDQuMyA0LjIgNiA0LjcgMS4zLjUgMyAuNSA0LjMgMCAxLjctLjUgMy4xLTIgNi00LjhsNjEtNjAuOWMzLjItMy4yIDQuOC00LjggNS41LTYuN3ExLTIuNi42LTUuM2MtLjMtMi0xLjYtMy45LTQtNy43bC0xNi40LTI1LjVjLTMuOC01LjgtNS42LTguNy04LjEtMTAuOGEyMiAyMiAwIDAgMC03LjUtNGMtMy4xLTEtMzItMS0zOC45LTFtMTEuNyAyMy44YTIuNCAyLjQgMCAwIDEgNC42IDBsNS40IDE0LjZxLjUgMS4zIDEuOSAxLjlsMTQuNiA1LjRjMi4xLjggMi4xIDMuNyAwIDQuNWwtMTQuNiA1LjRxLTEuNC42LTIgMmwtNS4zIDE0LjZhMi40IDIuNCAwIDAgMS00LjYgMGwtNS40LTE0LjdxLS41LTEuMi0xLjktMS45bC0xNC42LTUuNGEyLjQgMi40IDAgMCAxIDAtNC41bDE0LjYtNS40cTEuNC0uNSAxLjktMnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GramLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gram, brand colour #30A1F5. */
export function GramLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gram", style, ...props }: GramLogoProps) {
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

export default GramLogo;
