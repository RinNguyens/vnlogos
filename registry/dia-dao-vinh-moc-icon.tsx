// Địa đạo Vịnh Mốc line icon (Vĩnh Linh cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DiaDaoVinhMocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Địa đạo Vịnh Mốc". */
  title?: string;
};

/** Địa đạo Vịnh Mốc, Vĩnh Linh cũ · Quảng Trị. Line icon on the 24 px grid. */
export function DiaDaoVinhMocIcon({ size = 24, color, strokeWidth = 1.75, title = "Địa đạo Vịnh Mốc", ...props }: DiaDaoVinhMocIconProps) {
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
      <path d="M2 5h17"/><path d="M19 5c.6 6-.6 12 .4 17"/><path d="M4 9h11l1.6 3M5 12h11"/><path d="M5 12l-1.6 3H19"/><path d="M4 5v4"/>
    </svg>
  );
}

export default DiaDaoVinhMocIcon;
