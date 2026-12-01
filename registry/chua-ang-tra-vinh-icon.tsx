// Chùa Âng line icon (Trà Vinh · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaAngTraVinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Âng". */
  title?: string;
};

/** Chùa Âng, Trà Vinh · Vĩnh Long. Line icon on the 24 px grid. */
export function ChuaAngTraVinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Âng", ...props }: ChuaAngTraVinhIconProps) {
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
      <path d="M12 2v2.4"/><path d="M8.4 7.6 12 4.4l3.6 3.2"/><path d="M5 11.4 12 6.8l7 4.6"/><path d="M2 15l10-5.6L22 15"/><path d="M4.4 15v4.6h15.2V15"/><path d="M8 19.6v-2.4M12 19.6v-2.4M16 19.6v-2.4"/><path d="M2 22h20"/>
    </svg>
  );
}

export default ChuaAngTraVinhIcon;
