// Phá Tam Giang line icon (Phong Điền, Quảng Điền cũ · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PhaTamGiangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Phá Tam Giang". */
  title?: string;
};

/** Phá Tam Giang, Phong Điền, Quảng Điền cũ · Huế. Line icon on the 24 px grid. */
export function PhaTamGiangIcon({ size = 24, color, strokeWidth = 1.75, title = "Phá Tam Giang", ...props }: PhaTamGiangIconProps) {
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
      <path d="M2 14h20"/><path d="M7 14a5 5 0 0 1 10 0"/><path d="M4 18c2.4 1.2 8 1.2 10.4 0l-1 2c-2.4.6-6 .6-8.4 0Z"/><path d="M18.6 11v6M21 12v5"/>
    </svg>
  );
}

export default PhaTamGiangIcon;
