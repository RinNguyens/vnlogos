// Trống quân Đức Bác line icon (Đức Bác, Sông Lô · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrongQuanDucBacIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trống quân Đức Bác". */
  title?: string;
};

/** Trống quân Đức Bác, Đức Bác, Sông Lô · Phú Thọ mới. Line icon on the 24 px grid. */
export function TrongQuanDucBacIcon({ size = 24, color, strokeWidth = 1.75, title = "Trống quân Đức Bác", ...props }: TrongQuanDucBacIconProps) {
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
      <ellipse cx="11" cy="11" rx="5.6" ry="2"/><path d="M5.4 11v5c0 1.1 2.5 2 5.6 2s5.6-.9 5.6-2v-5"/><path d="M5.6 12.6C4 8 6.4 4 11 4s7 4 5.4 8.6"/><path d="M18.4 7.4l2.8 6"/><path d="M2 21c1.6-1.2 3.4-1.2 5 0s3.4 1.2 5 0 3.4-1.2 5 0 3.4 1.2 5 0"/>
    </svg>
  );
}

export default TrongQuanDucBacIcon;
