// Bánh chưng Bờ Đậu line icon (Bờ Đậu · Phú Lương · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhChungBoDauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh chưng Bờ Đậu". */
  title?: string;
};

/** Bánh chưng Bờ Đậu, Bờ Đậu · Phú Lương · Thái Nguyên. Line icon on the 24 px grid. */
export function BanhChungBoDauIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh chưng Bờ Đậu", ...props }: BanhChungBoDauIconProps) {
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
      <path d="M4 8.6 12 5l8 3.6-8 3.6Z"/><path d="M4 8.6v8.2l8 3.8v-8.4M20 8.6v8.2l-8 3.8"/><path d="M7.6 7l8 3.6v8.2M16.4 7 8.4 10.6v8.2"/>
    </svg>
  );
}

export default BanhChungBoDauIcon;
