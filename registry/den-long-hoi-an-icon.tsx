// Đèn lồng Hội An line icon (Phố cổ Hội An · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DenLongHoiAnIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đèn lồng Hội An". */
  title?: string;
};

/** Đèn lồng Hội An, Phố cổ Hội An · Đà Nẵng. Line icon on the 24 px grid. */
export function DenLongHoiAnIcon({ size = 24, color, strokeWidth = 1.75, title = "Đèn lồng Hội An", ...props }: DenLongHoiAnIconProps) {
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
      <path d="M2 3.4c6 2.6 14 2.6 20 0"/><path d="M7 4.6V6M17 4.6V6"/><path d="M5.4 6h3.2M15.4 6h3.2"/><path d="M5.4 6C3 8 3 12 5.4 14h3.2c2.4-2 2.4-6 0-8"/><path d="M15.4 6c-2.4 2-2.4 6 0 8h3.2c2.4-2 2.4-6 0-8"/><path d="M7 14v4M17 14v4"/>
    </svg>
  );
}

export default DenLongHoiAnIcon;
