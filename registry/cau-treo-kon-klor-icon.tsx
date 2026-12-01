// Cầu treo Kon Klor line icon (Sông Đăk Bla · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauTreoKonKlorIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu treo Kon Klor". */
  title?: string;
};

/** Cầu treo Kon Klor, Sông Đăk Bla · Quảng Ngãi. Line icon on the 24 px grid. */
export function CauTreoKonKlorIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu treo Kon Klor", ...props }: CauTreoKonKlorIconProps) {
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
      <path d="M2 16h20"/><path d="M7 21V6M17 21V6"/><path d="M2 10c2 3 4 2 5-4 2 7 8 7 10 0 1 6 3 7 5 4"/><path d="M10 12.6V16M12 13.4V16M14 12.6V16"/><path d="M3 20h3M18 20h3"/>
    </svg>
  );
}

export default CauTreoKonKlorIcon;
