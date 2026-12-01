// Chiếu cói làng Hới line icon (Tân Lễ, Hưng Hà cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChieuHoiThaiBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chiếu cói làng Hới". */
  title?: string;
};

/** Chiếu cói làng Hới, Tân Lễ, Hưng Hà cũ · Hưng Yên. Line icon on the 24 px grid. */
export function ChieuHoiThaiBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Chiếu cói làng Hới", ...props }: ChieuHoiThaiBinhIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      color={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      <path d="M5.4 3.6h13.2a2.4 2.4 0 0 1 0 4.8H5.4a2.4 2.4 0 0 1 0-4.8Z"/><path d="M5.4 8.4 3 19.4h18L18.6 8.4"/><path d="M4.6 12.2h14.8"/><path d="M4 16.4l1.6-1.4 1.6 1.4 1.6-1.4 1.6 1.4 1.6-1.4 1.6 1.4 1.6-1.4 1.6 1.4 1.6-1.4 1.6 1.4"/><path d="M5 21.6v.4M8.4 21.6v.4M12 21.6v.4M15.6 21.6v.4M19 21.6v.4"/>
    </svg>
  );
}

export default ChieuHoiThaiBinhIcon;
