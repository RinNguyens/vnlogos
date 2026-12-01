// Sống lưng khủng long Tà Xùa line icon (xã Tà Xùa · Bắc Yên cũ · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SongLungKhungLongTaXuaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sống lưng khủng long Tà Xùa". */
  title?: string;
};

/** Sống lưng khủng long Tà Xùa, xã Tà Xùa · Bắc Yên cũ · Sơn La. Line icon on the 24 px grid. */
export function SongLungKhungLongTaXuaIcon({ size = 24, color, strokeWidth = 1.75, title = "Sống lưng khủng long Tà Xùa", ...props }: SongLungKhungLongTaXuaIconProps) {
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
      <path d="M2 15 4 13l1 1 1.6-2.4 1 1 1.6-2.6 1 1 1.6-2.6 1 1 1.6-2.4 1.4 1.4 1.8-.4 2.4 1.4"/><path d="M2 18.4c1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0 1.5-1.4 3.5-1.4 5 0"/><path d="M4 21.6h16"/>
    </svg>
  );
}

export default SongLungKhungLongTaXuaIcon;
