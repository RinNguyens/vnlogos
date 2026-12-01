// Cồng chiêng Tây Nguyên line icon (Buôn Ma Thuột · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CongChiengDakLakIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cồng chiêng Tây Nguyên". */
  title?: string;
};

/** Cồng chiêng Tây Nguyên, Buôn Ma Thuột · Đắk Lắk. Line icon on the 24 px grid. */
export function CongChiengDakLakIcon({ size = 24, color, strokeWidth = 1.75, title = "Cồng chiêng Tây Nguyên", ...props }: CongChiengDakLakIconProps) {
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
      <path d="M2.6 3.4h18.8"/><path d="M4 3.4V21M20 3.4V21"/><ellipse cx="9.4" cy="11" rx="3.4" ry="4.6"/><path d="M9 11h.1"/><ellipse cx="15.6" cy="10" rx="2.4" ry="3.2"/><path d="M9.4 3.4v2.4M15.6 3.4v3.4"/><path d="M10.6 20l3.4-4"/>
    </svg>
  );
}

export default CongChiengDakLakIcon;
