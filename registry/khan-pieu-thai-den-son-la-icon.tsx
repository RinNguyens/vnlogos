// Khăn piêu Thái đen line icon (các bản Thái đen Thuận Châu, Mai Sơn, Mường La · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhanPieuThaiDenSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khăn piêu Thái đen". */
  title?: string;
};

/** Khăn piêu Thái đen, các bản Thái đen Thuận Châu, Mai Sơn, Mường La · Sơn La. Line icon on the 24 px grid. */
export function KhanPieuThaiDenSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Khăn piêu Thái đen", ...props }: KhanPieuThaiDenSonLaIconProps) {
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
      <path d="M3.4 4.6h17.2l-1 14.8H4.4Z"/><path d="M3.8 9h16.4M4.2 15h15.6"/><path d="M6 6.8l1-1.4 1 1.4-1 1.4ZM11 6.8l1-1.4 1 1.4-1 1.4ZM16 6.8l1-1.4 1 1.4-1 1.4Z"/><path d="M6 21.4v-1M10 21.4v-1M14 21.4v-1M18 21.4v-1"/>
    </svg>
  );
}

export default KhanPieuThaiDenSonLaIcon;
