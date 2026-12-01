// Cửu đỉnh line icon (Sân Thế Tổ Miếu · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CuuDinhHueIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cửu đỉnh". */
  title?: string;
};

/** Cửu đỉnh, Sân Thế Tổ Miếu · Huế. Line icon on the 24 px grid. */
export function CuuDinhHueIcon({ size = 24, color, strokeWidth = 1.75, title = "Cửu đỉnh", ...props }: CuuDinhHueIconProps) {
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
      <path d="M7 9h10"/><path d="M8 9c-1.4 3-1 6 1 7.6h6c2-1.6 2.4-4.6 1-7.6"/><path d="M8.6 9V6.6M15.4 9V6.6"/><path d="M9.4 16.6L8.6 20M14.6 16.6l.8 3.4M12 16.6V20"/><path d="M3 20h18"/>
    </svg>
  );
}

export default CuuDinhHueIcon;
