// Địa đạo Củ Chi line icon (Củ Chi · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DiaDaoCuChiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Địa đạo Củ Chi". */
  title?: string;
};

/** Địa đạo Củ Chi, Củ Chi · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function DiaDaoCuChiIcon({ size = 24, color, strokeWidth = 1.75, title = "Địa đạo Củ Chi", ...props }: DiaDaoCuChiIconProps) {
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
      <path d="M2 6.5h20"/><path d="M3.5 6.5 7.5 3.5"/><path d="M6.5 6.5v6.5a2 2 0 0 0 2 2h6a2 2 0 0 1 2 2v2.5"/><path d="M14 19.5h7"/><path d="M17 6.5l1.2-2.5 1.3 2.5"/>
    </svg>
  );
}

export default DiaDaoCuChiIcon;
