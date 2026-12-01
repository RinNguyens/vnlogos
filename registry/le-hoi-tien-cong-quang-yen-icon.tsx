// Lễ hội Tiên Công line icon (Đảo Hà Nam, Quảng Yên · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LeHoiTienCongQuangYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ hội Tiên Công". */
  title?: string;
};

/** Lễ hội Tiên Công, Đảo Hà Nam, Quảng Yên · Quảng Ninh. Line icon on the 24 px grid. */
export function LeHoiTienCongQuangYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ hội Tiên Công", ...props }: LeHoiTienCongQuangYenIconProps) {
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
      <path d="M2 8.4 22 7"/><path d="M7 8.2c1.6 4.2 8.6 4 10-.6"/><path d="M12 7.6V3.4"/><path d="M8.6 4.4c.8-2 6-2 6.8 0Z"/><circle cx="3" cy="11" r=".8"/><path d="M2.4 12.6 2 16.4M21.2 10 21.6 14"/><path d="M1.6 20.4 5 17.6h14l3.4 2.8"/>
    </svg>
  );
}

export default LeHoiTienCongQuangYenIcon;
