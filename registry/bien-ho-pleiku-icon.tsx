// Biển Hồ line icon (Pleiku · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BienHoPleikuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Biển Hồ". */
  title?: string;
};

/** Biển Hồ, Pleiku · Gia Lai. Line icon on the 24 px grid. */
export function BienHoPleikuIcon({ size = 24, color, strokeWidth = 1.75, title = "Biển Hồ", ...props }: BienHoPleikuIconProps) {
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
      <path d="M2 9h20"/><path d="M8.4 22L11.4 9h1.2l3 13"/><path d="M3.4 20l2-6 2 6ZM20.6 20l-2-6-2 6Z"/><path d="M5.4 20v2M18.6 20v2"/>
    </svg>
  );
}

export default BienHoPleikuIcon;
