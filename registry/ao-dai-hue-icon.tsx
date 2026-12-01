// Áo dài Huế line icon (Huế), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type AoDaiHueIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Áo dài Huế". */
  title?: string;
};

/** Áo dài Huế, Huế. Line icon on the 24 px grid. */
export function AoDaiHueIcon({ size = 24, color, strokeWidth = 1.75, title = "Áo dài Huế", ...props }: AoDaiHueIconProps) {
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
      <path d="M9.6 3.4h4.8"/><path d="M9.6 3.4L5 5.6 3 13l1.6.6L7 8.2v13h10v-13l2.4 5.4L21 13l-2-7.4-4.6-2.2"/><path d="M12 3.4V21"/>
    </svg>
  );
}

export default AoDaiHueIcon;
