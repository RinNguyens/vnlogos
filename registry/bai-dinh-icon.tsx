// Chùa Bái Đính line icon (Gia Viễn · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BaiDinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chùa Bái Đính". */
  title?: string;
};

/** Chùa Bái Đính, Gia Viễn · Ninh Bình mới. Line icon on the 24 px grid. */
export function BaiDinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Chùa Bái Đính", ...props }: BaiDinhIconProps) {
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
      <path d="M4 3h16M12 3v1.6"/><path d="M10.5 6.2a1.5 1.5 0 0 1 3 0"/><path d="M8.2 7.4c0-1.3 7.6-1.3 7.6 0l.5 7.6c.3 1.3 1.4 2.1 2.7 3H5c1.3-.9 2.4-1.7 2.7-3Z"/><path d="M7.9 10.4h8.2"/><path d="M12 18v2.6"/>
    </svg>
  );
}

export default BaiDinhIcon;
