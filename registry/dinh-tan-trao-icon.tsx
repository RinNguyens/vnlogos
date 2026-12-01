// Đình Tân Trào line icon (Tân Trào · Sơn Dương · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhTanTraoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đình Tân Trào". */
  title?: string;
};

/** Đình Tân Trào, Tân Trào · Sơn Dương · Tuyên Quang. Line icon on the 24 px grid. */
export function DinhTanTraoIcon({ size = 24, color, strokeWidth = 1.75, title = "Đình Tân Trào", ...props }: DinhTanTraoIconProps) {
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
      <path d="M2.4 11.2 7.2 4.4h9.6l4.8 6.8Z"/><path d="M4.6 11.2v7.6M9.6 11.2v7.6M14.4 11.2v7.6M19.4 11.2v7.6"/><path d="M3.6 14.8h16.8"/><path d="M2 21h20"/><path d="M7.2 4.4h9.6"/>
    </svg>
  );
}

export default DinhTanTraoIcon;
