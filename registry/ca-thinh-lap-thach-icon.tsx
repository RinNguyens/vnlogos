// Cá thính Lập Thạch line icon (Lập Thạch · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaThinhLapThachIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cá thính Lập Thạch". */
  title?: string;
};

/** Cá thính Lập Thạch, Lập Thạch · Phú Thọ mới. Line icon on the 24 px grid. */
export function CaThinhLapThachIcon({ size = 24, color, strokeWidth = 1.75, title = "Cá thính Lập Thạch", ...props }: CaThinhLapThachIconProps) {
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
      <path d="M9.8 2.2h4.4"/><path d="M9.4 16.6 9 15C6.6 14 5.6 12 5.6 9.4 5.6 6 8.4 3.4 12 3.4s6.4 2.6 6.4 6c0 2.6-1 4.6-3.4 5.6l-.4 1.6"/><path d="M3 16.6h18c-.2 2.6-4 4.4-9 4.4s-8.8-1.8-9-4.4Z"/><path d="M8.6 14.4l6.8 2.6M15.4 14.4l-6.8 2.6"/>
    </svg>
  );
}

export default CaThinhLapThachIcon;
