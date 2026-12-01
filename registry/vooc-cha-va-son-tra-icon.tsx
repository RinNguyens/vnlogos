// Voọc chà vá chân nâu line icon (Bán đảo Sơn Trà · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VoocChaVaSonTraIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Voọc chà vá chân nâu". */
  title?: string;
};

/** Voọc chà vá chân nâu, Bán đảo Sơn Trà · Đà Nẵng. Line icon on the 24 px grid. */
export function VoocChaVaSonTraIcon({ size = 24, color, strokeWidth = 1.75, title = "Voọc chà vá chân nâu", ...props }: VoocChaVaSonTraIconProps) {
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
      <path d="M2 16c6-1 13-1.8 20-3"/><path d="M8.4 15c-1-4 .4-7.4 3.6-8 3.2.6 4.6 4 3.6 7.6"/><path d="M9.6 4.6a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 0 0-4.8 0Z"/><path d="M8.6 4.2L7 3.4M15.4 4.2l1.6-.8"/><path d="M11.4 15.6c-.6 2-.4 4 .2 6.4"/>
    </svg>
  );
}

export default VoocChaVaSonTraIcon;
