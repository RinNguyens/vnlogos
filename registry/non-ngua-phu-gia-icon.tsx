// Nón ngựa Phú Gia line icon (Phù Cát · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NonNguaPhuGiaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nón ngựa Phú Gia". */
  title?: string;
};

/** Nón ngựa Phú Gia, Phù Cát · Gia Lai. Line icon on the 24 px grid. */
export function NonNguaPhuGiaIcon({ size = 24, color, strokeWidth = 1.75, title = "Nón ngựa Phú Gia", ...props }: NonNguaPhuGiaIconProps) {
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
      <path d="M2 12.9C5 9.9 8.6 8.1 12 7.5c3.4 0.6 7 2.4 10 5.4-3 1.2-17 1.2-20 0Z"/><path d="M10.4 7.7c0-1.6 0.6-2.6 1.6-2.6s1.6 1 1.6 2.6"/><path d="M6.4 14.1c1 2.8 3 4.6 5.6 5.4 2.6-0.8 4.6-2.6 5.6-5.4"/><path d="M12 19.5v2.4"/>
    </svg>
  );
}

export default NonNguaPhuGiaIcon;
