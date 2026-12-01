// Cơm cháy line icon (Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ComChayIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cơm cháy". */
  title?: string;
};

/** Cơm cháy, Ninh Bình mới. Line icon on the 24 px grid. */
export function ComChayIcon({ size = 24, color, strokeWidth = 1.75, title = "Cơm cháy", ...props }: ComChayIconProps) {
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
      <path d="M3 15.4c0 2.2 4 4 9 4s9-1.8 9-4"/><path d="M4.6 11.6 12 9.2l7 2.4-7 2.8Z"/><path d="M4.6 11.6v1.8l7.4 2.8 7-2.8v-1.8"/><path d="M9.2 11.6c.8-.5 1.6.2 2.4-.3s1.6.2 2.2-.2"/>
    </svg>
  );
}

export default ComChayIcon;
