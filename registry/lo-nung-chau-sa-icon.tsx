// Thành cổ Châu Sa line icon (Sơn Tịnh cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LoNungChauSaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thành cổ Châu Sa". */
  title?: string;
};

/** Thành cổ Châu Sa, Sơn Tịnh cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function LoNungChauSaIcon({ size = 24, color, strokeWidth = 1.75, title = "Thành cổ Châu Sa", ...props }: LoNungChauSaIconProps) {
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
      <path d="M2 11c3-4 17-4 20 0"/><path d="M2 14h20"/><path d="M9 17.6c0-1.8 1.6-3 4-3s4 1.2 4 3-1.6 3-4 3-4-1.2-4-3Z"/><path d="M9 17.6H6.4c-.8 0-1.4-.4-1.4-1s.6-1 1.4-1H8"/>
    </svg>
  );
}

export default LoNungChauSaIcon;
