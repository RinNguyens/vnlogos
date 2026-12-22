// SoFiUSD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyMiIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjMDBhMmM3IiBzdHJva2Utd2lkdGg9IjYiLz48ZyBmaWxsPSIjMDBhMmM3Ij48Y2lyY2xlIGN4PSI3My41IiBjeT0iNzMuNSIgcj0iMjIuODAwIi8+PGNpcmNsZSBjeD0iMTI0LjUiIGN5PSI3My41IiByPSIyMi44MDAiLz48Y2lyY2xlIGN4PSI3My41IiBjeT0iMTI0LjUiIHI9IjIyLjgwMCIvPjxjaXJjbGUgY3g9IjE3NS41IiBjeT0iMTI0LjUiIHI9IjIyLjgwMCIvPjxjaXJjbGUgY3g9IjEyNC41IiBjeT0iMTc1LjUiIHI9IjIyLjgwMCIvPjxjaXJjbGUgY3g9IjE3NS41IiBjeT0iMTc1LjUiIHI9IjIyLjgwMCIvPjwvZz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMwMGEyYzciIHN0cm9rZS13aWR0aD0iNiI+PGNpcmNsZSBjeD0iMTc1LjUiIGN5PSI3My41IiByPSIxOS41MDAiLz48Y2lyY2xlIGN4PSIxMjQuNSIgY3k9IjEyNC41IiByPSIxOS41MDAiLz48Y2lyY2xlIGN4PSI3My41IiBjeT0iMTc1LjUiIHI9IjE5LjUwMCIvPjwvZz48L3N2Zz4K";

export type SofiusdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** SoFiUSD, brand colour #00A2C7. */
export function SofiusdLogo({ size = 48, alt = "SoFiUSD", style, ...props }: SofiusdLogoProps) {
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

export default SofiusdLogo;
