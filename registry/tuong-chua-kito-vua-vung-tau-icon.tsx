// Tượng Chúa Kitô Vua line icon (Núi Nhỏ · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TuongChuaKitoVuaVungTauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tượng Chúa Kitô Vua". */
  title?: string;
};

/** Tượng Chúa Kitô Vua, Núi Nhỏ · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function TuongChuaKitoVuaVungTauIcon({ size = 24, color, strokeWidth = 1.75, title = "Tượng Chúa Kitô Vua", ...props }: TuongChuaKitoVuaVungTauIconProps) {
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
      <circle cx="12" cy="4.2" r="1.6"/><path d="M4.5 7.5h15"/><path d="M10.3 7.5 9.8 16h4.4l-.5-8.5"/><path d="M9.2 16h5.6v3H9.2Z"/><path d="M2 21c4-2 7-2.2 10-2.2s6 .2 10 2.2"/>
    </svg>
  );
}

export default TuongChuaKitoVuaVungTauIcon;
