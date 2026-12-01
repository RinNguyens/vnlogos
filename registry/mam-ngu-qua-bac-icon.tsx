// Mâm ngũ quả miền Bắc line icon (Bàn thờ gia tiên · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MamNguQuaBacIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mâm ngũ quả miền Bắc". */
  title?: string;
};

/** Mâm ngũ quả miền Bắc, Bàn thờ gia tiên · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function MamNguQuaBacIcon({ size = 24, color, strokeWidth = 1.75, title = "Mâm ngũ quả miền Bắc", ...props }: MamNguQuaBacIconProps) {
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
      <path d="M3 17.4h18"/><path d="M7 20h10M10.4 17.4 9.4 20m4.2-2.6 1 2.6"/><circle cx="8" cy="6.6" r="3.4"/><path d="M8 3.2c.4-.7 1-1 1.8-1.1"/><path d="M5 13.8c5.4 2.4 11.4 1.8 15.6-3.8.8.6.9 1.6.4 2.4-3.8 5-10.2 5.8-16 3.2Z"/><path d="M3 12.6l2 1.2M5.4 12.6c4.6 1 9.4-.4 12.4-4.6.8.6.9 1.6.4 2.4"/>
    </svg>
  );
}

export default MamNguQuaBacIcon;
