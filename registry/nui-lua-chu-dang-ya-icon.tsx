// Núi lửa Chư Đăng Ya line icon (Chư Păh · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NuiLuaChuDangYaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Núi lửa Chư Đăng Ya". */
  title?: string;
};

/** Núi lửa Chư Đăng Ya, Chư Păh · Gia Lai. Line icon on the 24 px grid. */
export function NuiLuaChuDangYaIcon({ size = 24, color, strokeWidth = 1.75, title = "Núi lửa Chư Đăng Ya", ...props }: NuiLuaChuDangYaIconProps) {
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
      <path d="M2 17c2.4-2 4.2-5.6 5.6-9.6.6-.8 8.2-.8 8.8 0C17.8 11.4 19.6 15 22 17"/><path d="M8 7.6c1.6.8 6.4.8 8 0"/><path d="M6.4 13.4h11.2"/><path d="M4 20.4h3.2M5.6 18.8V22M10.4 20.4h3.2M12 18.8V22M16.8 20.4H20M18.4 18.8V22"/>
    </svg>
  );
}

export default NuiLuaChuDangYaIcon;
