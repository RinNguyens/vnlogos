// Sênh tiền line icon (Nhạc cụ dân gian · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SenhTienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sênh tiền". */
  title?: string;
};

/** Sênh tiền, Nhạc cụ dân gian · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function SenhTienIcon({ size = 24, color, strokeWidth = 1.75, title = "Sênh tiền", ...props }: SenhTienIconProps) {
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
      <path d="M13.7 15L4.2 18.4L2.2 12.8L2.9 12.5L4.9 13.9L5.6 11.5L5.6 11.5L7.6 13L8.2 10.6L8.2 10.6L10.2 12L10.8 9.6L11.6 9.3"/><path d="M17.2 7.3L19.7 6.4L21.7 12.1L19.2 13"/><circle cx="15.4" cy="11.2" r="4.2"/><path d="M14 10.5L16.1 9.7L16.8 11.8L14.8 12.6Z"/>
    </svg>
  );
}

export default SenhTienIcon;
