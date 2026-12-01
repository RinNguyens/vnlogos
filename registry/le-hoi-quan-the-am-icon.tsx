// Lễ hội Quán Thế Âm line icon (Ngũ Hành Sơn cũ · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LeHoiQuanTheAmIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ hội Quán Thế Âm". */
  title?: string;
};

/** Lễ hội Quán Thế Âm, Ngũ Hành Sơn cũ · Đà Nẵng. Line icon on the 24 px grid. */
export function LeHoiQuanTheAmIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ hội Quán Thế Âm", ...props }: LeHoiQuanTheAmIconProps) {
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
      <path d="M2 19h20"/><path d="M5 15c0-2 2-3 3.4-2C9 10.4 15 10.4 15.6 13c1.4-1 3.4 0 3.4 2Z"/><path d="M9 13c0-2.4 1.4-4.4 3-5 1.6.6 3 2.6 3 5"/><path d="M12 6.4V4.6"/><path d="M4 15.4c4 1.4 12 1.4 16 0"/>
    </svg>
  );
}

export default LeHoiQuanTheAmIcon;
