// Cầu Long Biên line icon (Sông Hồng · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauLongBienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu Long Biên". */
  title?: string;
};

/** Cầu Long Biên, Sông Hồng · Hà Nội. Line icon on the 24 px grid. */
export function CauLongBienIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu Long Biên", ...props }: CauLongBienIconProps) {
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
      <path d="M3 15Q7.5 6.5 12 15Q16.5 6.5 21 15"/><path d="M2 15h20"/><path d="M5.25 11.8V15M7.5 10.75V15M9.75 11.8V15M14.25 11.8V15M16.5 10.75V15M18.75 11.8V15"/><path d="M3 15v3M21 15v3"/><path d="M6 20h4M14 20h4"/>
    </svg>
  );
}

export default CauLongBienIcon;
