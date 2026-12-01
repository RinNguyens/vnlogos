// Bánh cáy làng Nguyễn line icon (Nguyên Xá, Đông Hưng cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhCayLangNguyenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh cáy làng Nguyễn". */
  title?: string;
};

/** Bánh cáy làng Nguyễn, Nguyên Xá, Đông Hưng cũ · Hưng Yên. Line icon on the 24 px grid. */
export function BanhCayLangNguyenIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh cáy làng Nguyễn", ...props }: BanhCayLangNguyenIconProps) {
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
      <path d="M3.6 9 11 6l9.4 3-7.4 3Z"/><path d="M3.6 9v6l9.4 4v-6.8"/><path d="M13 19l7.4-3.4V9"/><path d="M6.6 12.6h.01M9.6 15.6h.01M7.4 16h.01M15.6 14.4h.01M18 12.4h.01M17.4 15.6h.01"/>
    </svg>
  );
}

export default BanhCayLangNguyenIcon;
