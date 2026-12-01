// Nhà thờ Đức Bà Sài Gòn line icon (Quận 1 cũ · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaThoDucBaSaiGonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà thờ Đức Bà Sài Gòn". */
  title?: string;
};

/** Nhà thờ Đức Bà Sài Gòn, Quận 1 cũ · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function NhaThoDucBaSaiGonIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà thờ Đức Bà Sài Gòn", ...props }: NhaThoDucBaSaiGonIconProps) {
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
      <path d="M4.5 21V10h4v11M15.5 21V10h4v11"/><path d="M4.5 10l2-6.5 2 6.5M15.5 10l2-6.5 2 6.5"/><path d="M8.5 21v-8l3.5-3 3.5 3v8"/><circle cx="12" cy="14.5" r="1.5"/><path d="M3 21h18"/>
    </svg>
  );
}

export default NhaThoDucBaSaiGonIcon;
