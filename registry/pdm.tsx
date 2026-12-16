// PDM logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNDciIGhlaWdodD0iMzg1IiBmaWxsPSJub25lIiB2aWV3Qm94PSIwIDAgMzQ3IDM4NSI+PHBhdGggZmlsbD0iI2FjNzVkNyIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJtMjUwLjIgODMgNTEuMiAyOS41YzMuMSAxLjggNSA1IDUgOC42djE0Mi4zYTEwIDEwIDAgMCAxLTUgOC43bC0zMSAxOC00LjUtMi43LTE1LjctOXptLTE4OSAxMzIuNSAxNjkuMSA5Ny42LTUyIDMwYTEwIDEwIDAgMCAxLTEwIDBMNDUgMjcyLjJjLTMtMS44LTUtNS4xLTUtOC43di0zNS42bDEuMi0uN3ptNDAtMjMgMTA5LTYzdjEyNS44em0xMDktMTA5LjJMNDAgMTgxLjZ2LTYwLjVjMC0zLjUgMi02LjggNS04LjZsMTIzLjItNzEuMmMzLjEtMS43IDctMS43IDEwIDBsMzIgMTguNXptLTYyLTc2LjZhNTAgNTAgMCAwIDEgNTAgMGwxMjMuMiA3MS4xYTUwIDUwIDAgMCAxIDI1IDQzLjN2MTQyLjNhNTAgNTAgMCAwIDEtMjUgNDMuM2wtMTIzLjIgNzEuMWE1MCA1MCAwIDAgMS01MCAwTDI1IDMwNi43YTUwIDUwIDAgMCAxLTI1LTQzLjNWMTIxLjFhNTAgNTAgMCAwIDEgMjUtNDMuM3oiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuNDQuNDJhMy4xIDMuMSAwIDAgMSAzLjEyIDBsNy42OSA0LjQ0YTMuMSAzLjEgMCAwIDEgMS41NiAyLjd2OC44OGEzLjEgMy4xIDAgMCAxLTEuNTYgMi43bC03LjY5IDQuNDRhMy4xIDMuMSAwIDAgMS0zLjEyIDBsLTcuNjktNC40NGEzLjEgMy4xIDAgMCAxLTEuNTYtMi43VjcuNTZhMy4xIDMuMSAwIDAgMSAxLjU2LTIuN1ptMy44NyAzLjMxLTItMS4xNWEuNi42IDAgMCAwLS42MiAwbC03LjcgNC40NGEuNi42IDAgMCAwLS4zLjU0djMuNzdMMTQuMyA1LjJabTIuNSAxMy42NSAxLjI1LjcyTDIwIDE2Ljk4YS42LjYgMCAwIDAgLjMxLS41NFY3LjU2YS42LjYgMCAwIDAtLjMtLjU0bC0zLjItMS44NVptLTIuNS0xLjQ0VjguMDdMNy41MSAxMlpNMy42OSAxNC4yMnYyLjIyYzAgLjIyLjEyLjQzLjMuNTRsNy43IDQuNDRhLjYuNiAwIDAgMCAuNjIgMGwzLjI1LTEuODgtMTAuNTUtNi4wOVoiLz48L3N2Zz4K\") center / contain no-repeat";

export type PdmLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** PDM, brand colour #AC75D7. */
export function PdmLogo({ size = 48, variant = "icon", color = "currentColor", alt = "PDM", style, ...props }: PdmLogoProps) {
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

export default PdmLogo;
