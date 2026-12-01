// Tháp Vĩnh Hưng line icon (Vĩnh Hưng A · Vĩnh Lợi · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapVinhHungIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Vĩnh Hưng". */
  title?: string;
};

/** Tháp Vĩnh Hưng, Vĩnh Hưng A · Vĩnh Lợi · Cà Mau. Line icon on the 24 px grid. */
export function ThapVinhHungIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Vĩnh Hưng", ...props }: ThapVinhHungIconProps) {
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
      <path d="M5 20V9l1-1V6l2-1 1.4-1.4 2 .6L13 3l1.6 1 2 .6 1.4 1.4v2l1 1v11"/><path d="M5 11h14M5 15h14"/><path d="M10.6 20v-4h2.8v4"/><path d="M3 20.5h18"/>
    </svg>
  );
}

export default ThapVinhHungIcon;
