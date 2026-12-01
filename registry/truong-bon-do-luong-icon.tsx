// Khu tưởng niệm Truông Bồn line icon (Mỹ Sơn, Đô Lương · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TruongBonDoLuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khu tưởng niệm Truông Bồn". */
  title?: string;
};

/** Khu tưởng niệm Truông Bồn, Mỹ Sơn, Đô Lương · Nghệ An. Line icon on the 24 px grid. */
export function TruongBonDoLuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Khu tưởng niệm Truông Bồn", ...props }: TruongBonDoLuongIconProps) {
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
      <path d="M10.6 16.4 11 4.4 12 3l1 1.4.4 12"/><path d="M8.4 16.4h7.2v1.8H8.4ZM6.6 18.2h10.8V20H6.6Z"/><path d="M4.4 20V12c0-2 .6-4 1.4-5.4.8 1.4 1.4 3.4 1.4 5.4v8M16.8 20v-8c0-2 .6-4 1.4-5.4.8 1.4 1.4 3.4 1.4 5.4v8"/><path d="M2 20h20"/>
    </svg>
  );
}

export default TruongBonDoLuongIcon;
