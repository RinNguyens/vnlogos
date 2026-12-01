// Thành nhà Mạc line icon (Chân núi Tô Thị · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhNhaMacLangSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thành nhà Mạc". */
  title?: string;
};

/** Thành nhà Mạc, Chân núi Tô Thị · Lạng Sơn. Line icon on the 24 px grid. */
export function ThanhNhaMacLangSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Thành nhà Mạc", ...props }: ThanhNhaMacLangSonIconProps) {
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
      <path d="M2 17.6 22 8.6v3.6L2 21.2Z"/><path d="M6 17.6v.1M10 15.8v.1M18 12.2v.1"/><path d="M12.6 16.6v-1.6a1.2 1.2 0 0 1 2.4-1.1v1.6"/><path d="M2 12 9 6l4 2.6L22 4"/>
    </svg>
  );
}

export default ThanhNhaMacLangSonIcon;
