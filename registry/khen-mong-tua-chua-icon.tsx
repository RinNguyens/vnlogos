// Khèn H'Mông Tủa Chùa line icon (Kể Cải · Tủa Chùa · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhenMongTuaChuaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khèn H'Mông Tủa Chùa". */
  title?: string;
};

/** Khèn H'Mông Tủa Chùa, Kể Cải · Tủa Chùa · Điện Biên. Line icon on the 24 px grid. */
export function KhenMongTuaChuaIcon({ size = 24, color, strokeWidth = 1.75, title = "Khèn H'Mông Tủa Chùa", ...props }: KhenMongTuaChuaIconProps) {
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
      <path d="M3.4 14 15 3.4M5 15.6l12.4-11M7 17.4l8.6-8"/><path d="M6 15c-.6-1.6.6-3.4 2.4-3.4 1 0 1.8.6 2.2 1.4l5.4 5.2c.8.8-.2 2.2-1.2 1.6L9.6 15.4c-1 1-2.8 1-3.6-.4Z"/><path d="M16 19.4l2 1.8"/>
    </svg>
  );
}

export default KhenMongTuaChuaIcon;
