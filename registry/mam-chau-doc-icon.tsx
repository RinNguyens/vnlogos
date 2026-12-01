// Mắm Châu Đốc line icon (Châu Đốc · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MamChauDocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mắm Châu Đốc". */
  title?: string;
};

/** Mắm Châu Đốc, Châu Đốc · An Giang. Line icon on the 24 px grid. */
export function MamChauDocIcon({ size = 24, color, strokeWidth = 1.75, title = "Mắm Châu Đốc", ...props }: MamChauDocIconProps) {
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
      <path d="M2 4h20v3c-1.6 1-3.4 1-5 0-1.6 1-3.4 1-5 0-1.6 1-3.4 1-5 0-1.6 1-3.4 1-5 0Z"/><ellipse cx="9" cy="14" rx="6" ry="2"/><path d="M3 14l1 5h10l1-5"/><path d="M7 14l1-.8M10 14l1 .8M9 13.2v1.6"/><path d="M18 13l3-3"/><path d="M2 21h20"/>
    </svg>
  );
}

export default MamChauDocIcon;
