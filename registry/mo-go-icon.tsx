// Mõ gỗ line icon (Nhà chùa · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MoGoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mõ gỗ". */
  title?: string;
};

/** Mõ gỗ, Nhà chùa · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function MoGoIcon({ size = 24, color, strokeWidth = 1.75, title = "Mõ gỗ", ...props }: MoGoIconProps) {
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
      <path d="M6.4 15.4C3.6 10.6 5.8 4.2 11 4.2s7.4 6.4 4.6 11.2"/><path d="M6.4 15.4c-1.8 0-3.4 1-3.4 2.6h6c0-1-.6-1.6-1.2-2M15.6 15.4c1.8 0 3.4 1 3.4 2.6h-6c0-1 .6-1.6 1.2-2"/><path d="M8.8 11.2h4.4c.6 0 1 .4 1 1s-.4 1-1 1H8.8c-.6 0-1-.4-1-1s.4-1 1-1Z"/><path d="M2.6 18h18.6v2.4H2.6Z"/><path d="M20.8 18l-1.8-8.2"/><circle cx="18.6" cy="8.2" r="1.5"/>
    </svg>
  );
}

export default MoGoIcon;
