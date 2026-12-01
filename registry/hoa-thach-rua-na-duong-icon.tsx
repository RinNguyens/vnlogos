// Hoá thạch rùa Na Dương line icon (Trũng Na Dương · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoaThachRuaNaDuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hoá thạch rùa Na Dương". */
  title?: string;
};

/** Hoá thạch rùa Na Dương, Trũng Na Dương · Lạng Sơn. Line icon on the 24 px grid. */
export function HoaThachRuaNaDuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Hoá thạch rùa Na Dương", ...props }: HoaThachRuaNaDuongIconProps) {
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
      <rect x="2" y="2" width="20" height="20" rx="3"/><ellipse cx="12" cy="12.8" rx="4.4" ry="5.2"/><circle cx="12" cy="5.8" r="1.2"/><path d="M12 10.4l1.6 1.2v2l-1.6 1.2-1.6-1.2v-2Z"/><path d="M8 10.2 5.4 8.6M16 10.2l2.6-1.6M8.2 16 5.8 18M15.8 16l2.4 2"/>
    </svg>
  );
}

export default HoaThachRuaNaDuongIcon;
