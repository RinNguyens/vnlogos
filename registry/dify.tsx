// Dify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIGFyaWEtbGFiZWw9IkRpZnkiIHJvbGU9ImltZyIgdmlld0JveD0iLTQuNTYgLTQuNjIgMjM0LjEyIDEwOS4yNCI+PHRpdGxlPkRpZnk8L3RpdGxlPjxwYXRoIGZpbGw9IiMwM2YiIGQ9Ik05OS4zNyAxNy41YzYuMzggMCA4Ljc1LTMuOSA4Ljc1LTguNzVTMTA1Ljc3IDAgOTkuMzcgMHMtOC43NSAzLjkxLTguNzUgOC43NSAyLjM2IDguNzYgOC43NSA4Ljc2Ii8+PHBhdGggZmlsbD0iIzAxMDkxNiIgZD0iTTI2LjU2LjAxSDB2ODEuMjRoMjYuNTZjMzIuODEgMCA0Mi4xOS0xOC43NCA0Mi4xOS00MC42MlM1OS4zNyAwIDI2LjU2IDBtLjMyIDY4Ljc1SDE1VjEyLjVoMTEuODhjMTguODcgMCAyNi44OCA5LjI2IDI2Ljg4IDI4LjEycy04LjAxIDI4LjEyLTI2Ljg4IDI4LjEyIi8+PHBhdGggZmlsbD0iIzAzZiIgZD0iTTEzMCAxOS4zOXY1LjYzaC0xNC4zOHYxMi41SDEzMHYzMS4yNWgtMjMuNzVWMjVINzV2MTIuNWgxNy40OXYzMS4yNUg3MS44NnYxMi41aDkzLjc0di0xMi41aC0yMS44N1YzNy41aDIxLjg3VjI1aC0yMS44N1YxMi41aDIxLjg3Vi4wMmgtMTYuMjVhMTkuNCAxOS40IDAgMCAwLTE5LjM4IDE5LjM4eiIvPjxwYXRoIGZpbGw9IiMwMTA5MTYiIGQ9Im0yMTAuMTYgMjUtMTIuNSA0MC42My0xMi41LTQwLjYyaC0xNC44NGwxOC4xMiA1Mi41NGMxLjg5IDUuNDgtMS4zIDkuOTUtNy4xIDkuOTVIMTc1VjEwMGg5LjM0YzguMTQgMCAxNS40Ny01LjE1IDE4LjIyLTEyLjgxTDIyNSAyNXoiLz48L3N2Zz4K";

export type DifyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Dify, brand colour #0033FF. */
export function DifyLogo({ size = 48, alt = "Dify", style, ...props }: DifyLogoProps) {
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

export default DifyLogo;
