// Rìu tay Rộc Tưng line icon (An Khê · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RiuTayRocTungIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rìu tay Rộc Tưng". */
  title?: string;
};

/** Rìu tay Rộc Tưng, An Khê · Gia Lai. Line icon on the 24 px grid. */
export function RiuTayRocTungIcon({ size = 24, color, strokeWidth = 1.75, title = "Rìu tay Rộc Tưng", ...props }: RiuTayRocTungIconProps) {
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
      <path d="M11 2.4l4 5 2.6 6.4-.6 5L13.8 22H9.4L6 18.6l-.2-5.8L8 6.6Z"/><path d="M11 2.4l-1 7.2 5.6 4.4M10 9.6l-4 3"/><path d="M2 22h20"/>
    </svg>
  );
}

export default RiuTayRocTungIcon;
