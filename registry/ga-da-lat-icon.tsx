// Ga Đà Lạt line icon (Đà Lạt · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GaDaLatIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ga Đà Lạt". */
  title?: string;
};

/** Ga Đà Lạt, Đà Lạt · Lâm Đồng. Line icon on the 24 px grid. */
export function GaDaLatIcon({ size = 24, color, strokeWidth = 1.75, title = "Ga Đà Lạt", ...props }: GaDaLatIconProps) {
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
      <path d="M3 20v-6.4h18V20"/><path d="M6 13.6l3-8 3 8M9.4 13.6l2.6-9 2.6 9M12 13.6l3-8 3 8"/><path d="M2 20h20"/><path d="M10.4 20v-3.4h3.2V20"/>
    </svg>
  );
}

export default GaDaLatIcon;
