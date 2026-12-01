// Làng cổ Đường Lâm line icon (Sơn Tây · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DuongLamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Làng cổ Đường Lâm". */
  title?: string;
};

/** Làng cổ Đường Lâm, Sơn Tây · Hà Nội. Line icon on the 24 px grid. */
export function DuongLamIcon({ size = 24, color, strokeWidth = 1.75, title = "Làng cổ Đường Lâm", ...props }: DuongLamIconProps) {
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
      <path d="M4 10.6c2 0 3.4-1.2 4-2.6h8c.6 1.4 2 2.6 4 2.6Z"/><path d="M6.4 10.6V20M17.6 10.6V20"/><path d="M9.6 20v-4.4a2.4 2.4 0 0 1 4.8 0V20"/><path d="M2 15h4.4M17.6 15H22"/><path d="M2 20h20"/>
    </svg>
  );
}

export default DuongLamIcon;
