// Bạch Dinh Vũng Tàu line icon (Núi Lớn · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BachDinhVungTauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bạch Dinh Vũng Tàu". */
  title?: string;
};

/** Bạch Dinh Vũng Tàu, Núi Lớn · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function BachDinhVungTauIcon({ size = 24, color, strokeWidth = 1.75, title = "Bạch Dinh Vũng Tàu", ...props }: BachDinhVungTauIconProps) {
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
      <path d="M5 18.5v-7.5h14v7.5"/><path d="M3.5 11 6 8h12l2.5 3"/><path d="M9.5 8 12 5l2.5 3"/><path d="M10.5 18.5v-2.5a1.5 1.5 0 0 1 3 0v2.5"/><path d="M7.5 13.5v2M16.5 13.5v2"/><path d="M2 21h20"/>
    </svg>
  );
}

export default BachDinhVungTauIcon;
