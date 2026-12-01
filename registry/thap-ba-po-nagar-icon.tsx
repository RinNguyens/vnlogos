// Tháp Bà Pô Nagar line icon (Nha Trang · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapBaPoNagarIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Bà Pô Nagar". */
  title?: string;
};

/** Tháp Bà Pô Nagar, Nha Trang · Khánh Hoà. Line icon on the 24 px grid. */
export function ThapBaPoNagarIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Bà Pô Nagar", ...props }: ThapBaPoNagarIconProps) {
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
      <path d="M12.4 21V11.4h5.2V21"/><path d="M11.8 11.4h6.4M13.2 11.4V9h3.6v2.4M13.8 9V7h2.4v2M14.4 7V5.2h1.2V7M15 5.2V2.6"/><path d="M2 21v-3.4h5V15h15"/><path d="M3.6 17.6v-6M7 15V9.6M2.4 11.6h2.4M5.8 9.6h2.4"/>
    </svg>
  );
}

export default ThapBaPoNagarIcon;
