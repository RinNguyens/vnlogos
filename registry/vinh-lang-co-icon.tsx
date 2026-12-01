// Vịnh Lăng Cô line icon (Phú Lộc cũ · Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VinhLangCoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vịnh Lăng Cô". */
  title?: string;
};

/** Vịnh Lăng Cô, Phú Lộc cũ · Huế. Line icon on the 24 px grid. */
export function VinhLangCoIcon({ size = 24, color, strokeWidth = 1.75, title = "Vịnh Lăng Cô", ...props }: VinhLangCoIconProps) {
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
      <path d="M2 11c2-3 4-4 6-2.4C10 6 13 5.4 15.4 8c2-1.4 4.6-.6 6.6 3"/><path d="M2 14.6c5 0 10 2 13 6.4"/><path d="M6 21c0-3 .6-5 2-6.6"/><path d="M8 14.4c-1.2-1-2.8-1-4 0M8 14.4c.4-1.4 1.6-2.2 3-2"/><path d="M17 15h4M19 18h3"/>
    </svg>
  );
}

export default VinhLangCoIcon;
