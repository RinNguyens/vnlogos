// Thành Bản Phủ line icon (Noong Hẹt cũ · huyện Điện Biên cũ · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhBanPhuNoongHetIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thành Bản Phủ". */
  title?: string;
};

/** Thành Bản Phủ, Noong Hẹt cũ · huyện Điện Biên cũ · Điện Biên. Line icon on the 24 px grid. */
export function ThanhBanPhuNoongHetIcon({ size = 24, color, strokeWidth = 1.75, title = "Thành Bản Phủ", ...props }: ThanhBanPhuNoongHetIconProps) {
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
      <path d="M2 15.6c3-1 6-1.2 8-.8M14 14.8c2.4-.4 5-.2 8 .8"/><path d="M10 14.8V21M14 14.8V21"/><path d="M7.6 9.8c1.2 0 2-.8 2.4-1.8h4c.4 1 1.2 1.8 2.4 1.8Z"/><path d="M9 9.8v3.6h6V9.8"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ThanhBanPhuNoongHetIcon;
