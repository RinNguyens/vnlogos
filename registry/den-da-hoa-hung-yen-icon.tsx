// Chử Đồng Tử · gậy và nón line icon (Đa Hoà · Dạ Trạch, Khoái Châu cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DenDaHoaHungYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chử Đồng Tử · gậy và nón". */
  title?: string;
};

/** Chử Đồng Tử · gậy và nón, Đa Hoà · Dạ Trạch, Khoái Châu cũ · Hưng Yên. Line icon on the 24 px grid. */
export function DenDaHoaHungYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Chử Đồng Tử · gậy và nón", ...props }: DenDaHoaHungYenIconProps) {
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
      <path d="M16.6 2.6v15.6"/><path d="M4.6 17.4l5.4-6.6 5.8 5.8c-3.4 1.8-8 2-11.2.8Z"/><path d="M2 20.6c4-1.8 16-1.8 20 0"/>
    </svg>
  );
}

export default DenDaHoaHungYenIcon;
