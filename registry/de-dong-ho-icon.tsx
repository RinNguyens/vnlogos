// Dê tranh Đông Hồ line icon (Làng Đông Hồ (Bắc Ninh) · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DeDongHoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dê tranh Đông Hồ". */
  title?: string;
};

/** Dê tranh Đông Hồ, Làng Đông Hồ (Bắc Ninh) · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function DeDongHoIcon({ size = 24, color, strokeWidth = 1.75, title = "Dê tranh Đông Hồ", ...props }: DeDongHoIconProps) {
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
      <path d="M16.6 2.6h4.8v4.8"/><path d="M7.9 10.8 L7.7 19.8 L9.4 19.8 L9.7 15.2 L14.9 15.2 L15.1 19.8 L16.8 19.8 L17.8 14.8 C18.5 14 18.9 12.6 18.9 10.6 C18.9 9.8 18.3 9.4 17.5 9.4 L11.1 9.4 L9.3 6.4 C8.7 5.6 7.9 5.4 7.1 5.8 L4.1 8.4 C3.7 8.8 3.9 9.6 4.5 9.6 L6.9 9.2Z"/><path d="M8.3 5.8 C8.1 3.6 9.9 2.4 11.9 2.8 C13.1 3 13.9 4 13.7 5.2"/><path d="M4.9 9.8 L5.3 12.6"/><path d="M18.7 9.8 L19.9 8.2"/>
    </svg>
  );
}

export default DeDongHoIcon;
