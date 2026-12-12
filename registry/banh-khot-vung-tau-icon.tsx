// Bánh khọt Vũng Tàu line icon (TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhKhotVungTauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh khọt Vũng Tàu". */
  title?: string;
};

/** Bánh khọt Vũng Tàu, TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function BanhKhotVungTauIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh khọt Vũng Tàu", ...props }: BanhKhotVungTauIconProps) {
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
      <circle cx="11.2" cy="13" r="8"/><circle cx="11.2" cy="9.2" r="1.3"/><circle cx="7.8" cy="12" r="1.3"/><circle cx="14.6" cy="12" r="1.3"/><circle cx="9" cy="16.3" r="1.3"/><circle cx="13.4" cy="16.3" r="1.3"/><path d="M2 13h1.2M19.2 13h1.2"/><path d="M17.2 4.5c2-1.5 4.5-0.5 4.5 1.8-2 1.2-4 0.5-4.5-1.8Z"/>
    </svg>
  );
}

export default BanhKhotVungTauIcon;
