// Trống cơm line icon (Nhạc cụ dân tộc Việt · Nhạc cụ Việt), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrongComIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trống cơm". */
  title?: string;
};

/** Trống cơm, Nhạc cụ dân tộc Việt · Nhạc cụ Việt. Line icon on the 24 px grid. */
export function TrongComIcon({ size = 24, color, strokeWidth = 1.75, title = "Trống cơm", ...props }: TrongComIconProps) {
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
      <path d="M3.5 10.4A2 4.4-20 0 0 6.5 18.7 2 4.4-20 0 0 3.5 10.4Z"/><path d="M3.5 10.4Q10.3 7.3 17.6 5.3A2 4.4-20 0 1 20.6 13.6Q13.7 16.7 6.5 18.7"/><path d="M16.2 5.8A2 4.4-20 0 1 19.2 14"/><path d="M5.6 10.7 17 8.5l-9.5 5.4 10.7-2-10.3 5.4"/>
    </svg>
  );
}

export default TrongComIcon;
