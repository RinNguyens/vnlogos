// Nem chua Thanh Hoá line icon (TP Thanh Hoá cũ · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NemChuaThanhHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nem chua Thanh Hoá". */
  title?: string;
};

/** Nem chua Thanh Hoá, TP Thanh Hoá cũ · Thanh Hoá. Line icon on the 24 px grid. */
export function NemChuaThanhHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Nem chua Thanh Hoá", ...props }: NemChuaThanhHoaIconProps) {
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
      <path d="M3 13.4h6v6H3ZM9 13.4h6v6H9ZM6 7.4h6v6H6Z"/><path d="M6 13.4v6M3 16.4h6M12 13.4v6M9 16.4h6M9 7.4v6M6 10.4h6"/><path d="M16.6 12.4h4.8v5.4h-4.8Z"/><path d="M18 12.2c-.8-1.4.4-2.8 1.8-2"/><path d="M2 21h20"/>
    </svg>
  );
}

export default NemChuaThanhHoaIcon;
