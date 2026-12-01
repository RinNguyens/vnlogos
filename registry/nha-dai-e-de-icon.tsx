// Nhà dài Ê Đê line icon (Buôn Ma Thuột · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaDaiEDeIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà dài Ê Đê". */
  title?: string;
};

/** Nhà dài Ê Đê, Buôn Ma Thuột · Đắk Lắk. Line icon on the 24 px grid. */
export function NhaDaiEDeIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà dài Ê Đê", ...props }: NhaDaiEDeIconProps) {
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
      <path d="M6 11.4c.8-3.4 2-5.4 4-6.4 4-.4 8-.4 12 0v6.4Z"/><path d="M7 11.4h15v3.4H7Z"/><path d="M9 14.8V20M13.4 14.8V20M17.8 14.8V20"/><path d="M2 20l3.4-8.6"/><path d="M3.4 16h2.4"/><path d="M4.2 10.4c.6-.8 1.6-.8 2.2 0"/><path d="M1.6 20h20.8"/>
    </svg>
  );
}

export default NhaDaiEDeIcon;
