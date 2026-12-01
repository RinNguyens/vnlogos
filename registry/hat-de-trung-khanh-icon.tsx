// Hạt dẻ Trùng Khánh line icon (Trùng Khánh · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HatDeTrungKhanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hạt dẻ Trùng Khánh". */
  title?: string;
};

/** Hạt dẻ Trùng Khánh, Trùng Khánh · Cao Bằng. Line icon on the 24 px grid. */
export function HatDeTrungKhanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Hạt dẻ Trùng Khánh", ...props }: HatDeTrungKhanhIconProps) {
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
      <path d="M12 4.4c3.8 1.6 4.8 5.6 3.8 9.2H8.2c-1-3.6 0-7.6 3.8-9.2Z"/><path d="M4.8 13.6h14.4c-.4 3.6-3.4 6-7.2 6s-6.8-2.4-7.2-6Z"/><path d="M4 16.6l-2 .6M5.4 19.2l-1.4 1.6M20 16.6l2 .6M18.6 19.2l1.4 1.6M12 19.6v2.4M8.4 19.2l-.8 2M15.6 19.2l.8 2"/>
    </svg>
  );
}

export default HatDeTrungKhanhIcon;
