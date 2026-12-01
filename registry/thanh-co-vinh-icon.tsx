// Cổng thành cổ Vinh line icon (Vinh · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhCoVinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cổng thành cổ Vinh". */
  title?: string;
};

/** Cổng thành cổ Vinh, Vinh · Nghệ An. Line icon on the 24 px grid. */
export function ThanhCoVinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Cổng thành cổ Vinh", ...props }: ThanhCoVinhIconProps) {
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
      <path d="M3.4 9.6h17.2V18H3.4Z"/><path d="M9.6 18v-3.4a2.4 2.4 0 0 1 4.8 0V18"/><path d="M8.4 9.6V7.4h7.2v2.2"/><path d="M6.4 7.4c1.4 0 2.4-.8 2.8-2h5.6c.4 1.2 1.4 2 2.8 2Z"/><path d="M2 20.6h20"/>
    </svg>
  );
}

export default ThanhCoVinhIcon;
