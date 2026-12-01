// Hồ Gươm · Tháp Rùa line icon (Hoàn Kiếm · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoGuomIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Gươm · Tháp Rùa". */
  title?: string;
};

/** Hồ Gươm · Tháp Rùa, Hoàn Kiếm · Hà Nội. Line icon on the 24 px grid. */
export function HoGuomIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Gươm · Tháp Rùa", ...props }: HoGuomIconProps) {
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
      <path d="M9.2 15.6V11h5.6v4.6"/><path d="M10.2 11V8h3.6v3"/><path d="M10.6 6.2h2.8L12 4.2Z"/><path d="M12 4.2V2.6"/><path d="M5.6 15.6c1.6-1.4 11.2-1.4 12.8 0"/><path d="M2 15.6h20"/><path d="M4 19h5M13 19h7"/>
    </svg>
  );
}

export default HoGuomIcon;
