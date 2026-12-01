// Bánh mướt Diễn Châu line icon (Diễn Châu · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhMuotDienChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh mướt Diễn Châu". */
  title?: string;
};

/** Bánh mướt Diễn Châu, Diễn Châu · Nghệ An. Line icon on the 24 px grid. */
export function BanhMuotDienChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh mướt Diễn Châu", ...props }: BanhMuotDienChauIconProps) {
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
      <circle cx="12" cy="12" r="9.6"/><path d="M5.8 8.2h2a1.3 1.3 0 0 1 0 2.6h-2a1.3 1.3 0 0 1 0-2.6ZM11.0 8.2h2a1.3 1.3 0 0 1 0 2.6h-2a1.3 1.3 0 0 1 0-2.6ZM16.2 8.2h2a1.3 1.3 0 0 1 0 2.6h-2a1.3 1.3 0 0 1 0-2.6ZM5.8 13.2h2a1.3 1.3 0 0 1 0 2.6h-2a1.3 1.3 0 0 1 0-2.6ZM11.0 13.2h2a1.3 1.3 0 0 1 0 2.6h-2a1.3 1.3 0 0 1 0-2.6ZM16.2 13.2h2a1.3 1.3 0 0 1 0 2.6h-2a1.3 1.3 0 0 1 0-2.6Z"/>
    </svg>
  );
}

export default BanhMuotDienChauIcon;
