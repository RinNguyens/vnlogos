// Nhà cổ Cái Cường line icon (Bình Hoà Phước · cù lao An Bình · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaCoCaiCuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà cổ Cái Cường". */
  title?: string;
};

/** Nhà cổ Cái Cường, Bình Hoà Phước · cù lao An Bình · Vĩnh Long. Line icon on the 24 px grid. */
export function NhaCoCaiCuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà cổ Cái Cường", ...props }: NhaCoCaiCuongIconProps) {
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
      <path d="M2 10 5.4 6h13.2L22 10Z"/><path d="M3.6 10v8.6h16.8V10"/><path d="M6.4 16v-2.4a1.2 1.2 0 0 1 2.4 0V16M15.2 16v-2.4a1.2 1.2 0 0 1 2.4 0V16"/><path d="M10.8 18.6v-3.4a1.2 1.2 0 0 1 2.4 0v3.4"/><path d="M12 18.6c-2.4 0-3.8.8-5 2M12 18.6c2.4 0 3.8.8 5 2"/><path d="M2 21h20"/>
    </svg>
  );
}

export default NhaCoCaiCuongIcon;
