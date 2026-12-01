// Bánh trứng kiến line icon (Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhTrungKienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh trứng kiến". */
  title?: string;
};

/** Bánh trứng kiến, Cao Bằng. Line icon on the 24 px grid. */
export function BanhTrungKienIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh trứng kiến", ...props }: BanhTrungKienIconProps) {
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
      <path d="M2.6 19.6c1.8-3.6 5.6-5.8 10-5.8 3.6 0 6.8 1.4 8.8 3.6-3.4 2.6-13.8 3.6-18.8 2.2Z"/><path d="M5.4 18.6c4-1.2 9.4-1.8 14-1.6"/><path d="M7 12.6c-.4-4 2-7.4 5.6-7.4 3.4 0 5.4 3 4.6 6.6-1.6 1.6-8.4 2.2-10.2.8Z"/><path d="M12.4 5.4v7.2M7.2 9.6c3 .6 6.4.4 10-.4"/>
    </svg>
  );
}

export default BanhTrungKienIcon;
