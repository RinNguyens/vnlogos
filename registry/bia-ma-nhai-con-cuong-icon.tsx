// Bia Ma Nhai · sông Lam line icon (núi Thành Nam, Con Cuông · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BiaMaNhaiConCuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bia Ma Nhai · sông Lam". */
  title?: string;
};

/** Bia Ma Nhai · sông Lam, núi Thành Nam, Con Cuông · Nghệ An. Line icon on the 24 px grid. */
export function BiaMaNhaiConCuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Bia Ma Nhai · sông Lam", ...props }: BiaMaNhaiConCuongIconProps) {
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
      <path d="M3.4 17V5.4C3.4 3.8 4.6 2.6 6.2 2.6h11.6c1.6 0 2.8 1.2 2.8 2.8V17"/><path d="M8 6.4h8v6.2H8Z"/><path d="M10 8v3M12 8v3M14 8v3"/><path d="M2 17h20"/><path d="M5 20h4M15 20h4.4"/><path d="M10 21.4h4.6"/>
    </svg>
  );
}

export default BiaMaNhaiConCuongIcon;
