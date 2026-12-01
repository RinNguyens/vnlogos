// Nhút Thanh Chương line icon (Thanh Chương · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhutThanhChuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhút Thanh Chương". */
  title?: string;
};

/** Nhút Thanh Chương, Thanh Chương · Nghệ An. Line icon on the 24 px grid. */
export function NhutThanhChuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhút Thanh Chương", ...props }: NhutThanhChuongIconProps) {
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
      <path d="M5.6 7.6C3.4 8.6 2.8 11.6 3.2 14.4c.4 2.6 1.8 4 4 4h4.6c2.2 0 3.6-1.4 4-4 .4-2.8-.2-5.8-2.4-6.8"/><path d="M5 7.6c.6-2.2 3-3 4.4-2 1.4-1 3.8-.2 4.6 2Z"/><path d="M19 20.4c-1.8 0-3-1.6-3-3.8s1.2-4 3-4 3 1.8 3 4-1.2 3.8-3 3.8Z"/><path d="M19 12.6c0-1 .6-1.8 1.4-2.2"/><path d="M2 20.6h13"/>
    </svg>
  );
}

export default NhutThanhChuongIcon;
