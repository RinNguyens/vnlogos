// Vải lanh Lùng Tám line icon (Lùng Tám · Quản Bạ · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LanhLungTamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vải lanh Lùng Tám". */
  title?: string;
};

/** Vải lanh Lùng Tám, Lùng Tám · Quản Bạ · Tuyên Quang. Line icon on the 24 px grid. */
export function LanhLungTamIcon({ size = 24, color, strokeWidth = 1.75, title = "Vải lanh Lùng Tám", ...props }: LanhLungTamIconProps) {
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
      <path d="M3.6 21V4.4M6 21V3.4M8.4 21V4.6"/><path d="M2.6 12.6h7"/><path d="M11.6 13.4h9.8V21h-9.8Z"/><path d="M11.6 17.2h9.8"/><circle cx="16.4" cy="7.4" r="3.2"/><path d="M14 6.6c1.4-.8 3.4-.8 4.8 0M13.8 8.6c1.6-.8 3.6-.8 5.2 0"/>
    </svg>
  );
}

export default LanhLungTamIcon;
