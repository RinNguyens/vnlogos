// Cột cờ Hà Nội line icon (Ba Đình · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CotCoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cột cờ Hà Nội". */
  title?: string;
};

/** Cột cờ Hà Nội, Ba Đình · Hà Nội. Line icon on the 24 px grid. */
export function CotCoIcon({ size = 24, color, strokeWidth = 1.75, title = "Cột cờ Hà Nội", ...props }: CotCoIconProps) {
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
      <path d="M3.6 21l1.4-2.8h14L20.4 21"/><path d="M6.6 18.2l1-2.4h8.8l1 2.4"/><path d="M10 15.8l.5-8.2h3l.5 8.2"/><path d="M9.6 7.6h4.8V5.8H9.6Z"/><path d="M12 5.8V1.8"/><path d="M12 2.2c1.6-.6 2.8.6 4.6 0v3c-1.8.6-3-.6-4.6 0"/><path d="M2 21h20"/>
    </svg>
  );
}

export default CotCoIcon;
