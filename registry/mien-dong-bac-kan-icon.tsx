// Miến dong Bắc Kạn line icon (Côn Minh · Na Rì · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MienDongBacKanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Miến dong Bắc Kạn". */
  title?: string;
};

/** Miến dong Bắc Kạn, Côn Minh · Na Rì · Thái Nguyên. Line icon on the 24 px grid. */
export function MienDongBacKanIcon({ size = 24, color, strokeWidth = 1.75, title = "Miến dong Bắc Kạn", ...props }: MienDongBacKanIconProps) {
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
      <path d="M3 21V4M21 21V4M2 5h20"/><path d="M5.8 5v8.6c0 1.2 2 1.2 2 0V5M9.8 5v9.6c0 1.2 2 1.2 2 0V5M13.8 5v8.6c0 1.2 2 1.2 2 0V5M17.4 5v9.6c0 1.2 1.8 1.2 1.8 0V5"/><path d="M2 21h20"/>
    </svg>
  );
}

export default MienDongBacKanIcon;
