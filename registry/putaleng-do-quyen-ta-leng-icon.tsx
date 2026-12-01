// Đỗ quyên Putaleng line icon (Tả Lèng · Tam Đường cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PutalengDoQuyenTaLengIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đỗ quyên Putaleng". */
  title?: string;
};

/** Đỗ quyên Putaleng, Tả Lèng · Tam Đường cũ · Lai Châu. Line icon on the 24 px grid. */
export function PutalengDoQuyenTaLengIcon({ size = 24, color, strokeWidth = 1.75, title = "Đỗ quyên Putaleng", ...props }: PutalengDoQuyenTaLengIconProps) {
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
      <path d="M2 11 7 5l2 2 3-4 4 5"/><circle cx="12" cy="14.4" r="2.2"/><circle cx="16.4" cy="16" r="2"/><circle cx="9" cy="17.4" r="2"/><path d="M7 21.6c1.6-1.8 3-2.8 4.6-3.2M5 18l2 .8M19.6 19.6l-2-1.4"/>
    </svg>
  );
}

export default PutalengDoQuyenTaLengIcon;
