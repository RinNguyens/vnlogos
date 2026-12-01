// Ca trù line icon (Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaTruIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ca trù". */
  title?: string;
};

/** Ca trù, Hà Nội. Line icon on the 24 px grid. */
export function CaTruIcon({ size = 24, color, strokeWidth = 1.75, title = "Ca trù", ...props }: CaTruIconProps) {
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
      <path d="M3.6 3.6l9.8 9.8"/><path d="M12 15l3-3 5.6 3.2-5.4 5.4Z"/><path d="M5.4 6.6l1.2-1.2M7.6 8.8l1.2-1.2M9.8 11l1.2-1.2"/><path d="M15.4 3.6h5.2v2.4c0 .9-5.2.9-5.2 0Z"/><path d="M2.6 20h6.4M3.4 17.6l5-2.2"/>
    </svg>
  );
}

export default CaTruIcon;
