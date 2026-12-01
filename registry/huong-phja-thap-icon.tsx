// Hương Phja Thắp line icon (Phúc Sen · Quảng Hoà cũ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HuongPhjaThapIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hương Phja Thắp". */
  title?: string;
};

/** Hương Phja Thắp, Phúc Sen · Quảng Hoà cũ · Cao Bằng. Line icon on the 24 px grid. */
export function HuongPhjaThapIcon({ size = 24, color, strokeWidth = 1.75, title = "Hương Phja Thắp", ...props }: HuongPhjaThapIconProps) {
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
      <path d="M1.6 18h20.8"/><path d="M2.4 18a5.6 5.6 0 0 1 11.2 0"/><path d="M8 18 4.2 14.2M8 18v-5.4M8 18l3.8-3.8"/><path d="M14 18a4 4 0 0 1 8 0"/><path d="M18 18v-3.8M18 18l-2.6-2.6M18 18l2.6-2.6"/><circle cx="18.6" cy="5.4" r="1.8"/>
    </svg>
  );
}

export default HuongPhjaThapIcon;
