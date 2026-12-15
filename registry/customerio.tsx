// Customer.io logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4MCI+PHBhdGggZmlsbD0iI2ZmY2QwMCIgZD0iTTEyNy44IDEwMi40YTUxLjIgNTEuMiAwIDEgMC01MS4yLTUxLjIgNTEgNTEgMCAwIDAgNTEuMiA1MS4yIi8+PHBhdGggZmlsbD0iIzAwZWNiYiIgZD0iTTEyOC4yIDEyOGgtLjJhNzcgNzcgMCAwIDEtNzQuNS01Ny45QzUxIDYwIDQyLjYgNTEuMiAzMi4xIDUxLjJIMGExMjggMTI4IDAgMCAwIDEyOCAxMjhoLjJ6Ii8+PHBhdGggZmlsbD0iI2FmNjRmZiIgZD0iTTEyNy44IDEyOGguMmE3NyA3NyAwIDAgMCA3NC40LTU3LjljMi42LTEwLjIgMTEtMTguOSAyMS41LTE4LjlIMjU2YTEyOCAxMjggMCAwIDEtMTI4IDEyOGgtLjJ6Ii8+PHBhdGggZmlsbD0iIzcxMzFmZiIgZD0iTTIxOC41IDE0MS43YTEyOCAxMjggMCAwIDEtMTgxIDBsMzYuMi0zNi4yYzMwIDMwIDc4LjYgMzAgMTA4LjYgMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE4MCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI3LjggMTAyLjRhNTEuMiA1MS4yIDAgMSAwLTUxLjItNTEuMiA1MSA1MSAwIDAgMCA1MS4yIDUxLjJtLjQgMjUuNmgtLjJhNzcgNzcgMCAwIDEtNzQuNS01Ny45QzUxIDYwIDQyLjYgNTEuMiAzMi4xIDUxLjJIMGExMjggMTI4IDAgMCAwIDEyOCAxMjhoLjJ6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI3LjggMTI4aC4yYTc3IDc3IDAgMCAwIDc0LjQtNTcuOWMyLjYtMTAuMiAxMS0xOC45IDIxLjUtMTguOUgyNTZhMTI4IDEyOCAwIDAgMS0xMjggMTI4aC0uMnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yMTguNSAxNDEuN2ExMjggMTI4IDAgMCAxLTE4MSAwbDM2LjItMzYuMmMzMCAzMCA3OC42IDMwIDEwOC42IDB6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type CustomerioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Customer.io, brand colour #FFCD00. */
export function CustomerioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Customer.io", style, ...props }: CustomerioLogoProps) {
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

export default CustomerioLogo;
