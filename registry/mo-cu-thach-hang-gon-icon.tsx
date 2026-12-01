// Mộ cự thạch Hàng Gòn line icon (Hàng Gòn, Long Khánh cũ · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MoCuThachHangGonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mộ cự thạch Hàng Gòn". */
  title?: string;
};

/** Mộ cự thạch Hàng Gòn, Hàng Gòn, Long Khánh cũ · Đồng Nai. Line icon on the 24 px grid. */
export function MoCuThachHangGonIcon({ size = 24, color, strokeWidth = 1.75, title = "Mộ cự thạch Hàng Gòn", ...props }: MoCuThachHangGonIconProps) {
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
      <path d="M8 13.5h10v5H8Z"/><path d="M8 13.5l2-2h10l-2 2M18 18.5l2-2v-5"/><path d="M3.5 20V6l1 -1 .8 1.5.8-1.5 1 1V20"/><path d="M2 20.5h20"/>
    </svg>
  );
}

export default MoCuThachHangGonIcon;
