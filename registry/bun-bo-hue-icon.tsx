// Bún bò Huế line icon (Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BunBoHueIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bún bò Huế". */
  title?: string;
};

/** Bún bò Huế, Huế. Line icon on the 24 px grid. */
export function BunBoHueIcon({ size = 24, color, strokeWidth = 1.75, title = "Bún bò Huế", ...props }: BunBoHueIconProps) {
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
      <path d="M3 12h18"/><path d="M3 12c0 4.6 4 8 9 8s9-3.4 9-8"/><path d="M5.4 9.4c1.6-1.6 3 1.6 4.6 0s3 1.6 4.6 0"/><path d="M15 8.4L21 3"/><path d="M17.4 9.4L22 6"/>
    </svg>
  );
}

export default BunBoHueIcon;
