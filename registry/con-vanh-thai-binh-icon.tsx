// Cồn Vành · phi lao line icon (Nam Phú, Tiền Hải cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ConVanhThaiBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cồn Vành · phi lao". */
  title?: string;
};

/** Cồn Vành · phi lao, Nam Phú, Tiền Hải cũ · Hưng Yên. Line icon on the 24 px grid. */
export function ConVanhThaiBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Cồn Vành · phi lao", ...props }: ConVanhThaiBinhIconProps) {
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
      <path d="M3.6 16.4c0-4 .8-8 2-11 1.2 3 2 7 2 11Z"/><path d="M9 15.4c0-4 .8-8 2-11 1.2 3 2 7 2 11Z"/><path d="M14.6 15c0-3.4.8-6.6 1.8-9 1 2.4 1.8 5.6 1.8 9Z"/><path d="M2 19.4c4-3 14-4 20-2"/><path d="M3 22c1.4-.6 2.8-.6 4.2 0M15 22c1.4-.6 2.8-.6 4.2 0"/><path d="M18 3.6q.8-.8 1.6 0q.8-.8 1.6 0"/>
    </svg>
  );
}

export default ConVanhThaiBinhIcon;
