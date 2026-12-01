// Pa pỉnh tộp line icon (các bản Thái Phong Thổ, Tam Đường · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PaPinhTopLaiChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Pa pỉnh tộp". */
  title?: string;
};

/** Pa pỉnh tộp, các bản Thái Phong Thổ, Tam Đường · Lai Châu. Line icon on the 24 px grid. */
export function PaPinhTopLaiChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Pa pỉnh tộp", ...props }: PaPinhTopLaiChauIconProps) {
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
      <path d="M4 11.4c2-2.4 9-3 12-1.2l2.6-1.6-.4 5-2.2-.8c-3 2-10 1.4-12-1.4Z"/><path d="M2.4 8.6 21 7.2M2.6 14.8l18.6 1"/><path d="M5 18.6c1.4-1 3-1 4.4 0 1.4-1 3-1 4.4 0 1.4-1 3-1 4.4 0"/><path d="M5.6 7.6v8.2"/>
    </svg>
  );
}

export default PaPinhTopLaiChauIcon;
