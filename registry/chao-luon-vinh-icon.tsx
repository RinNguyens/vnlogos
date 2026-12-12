// Món lươn xứ Nghệ line icon (Vinh · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChaoLuonVinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Món lươn xứ Nghệ". */
  title?: string;
};

/** Món lươn xứ Nghệ, Vinh · Nghệ An. Line icon on the 24 px grid. */
export function ChaoLuonVinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Món lươn xứ Nghệ", ...props }: ChaoLuonVinhIconProps) {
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
      <path d="M2 12.32h14.23c0 3.66-3.08 6.35-7.11 6.35S2 15.98 2 12.32Z"/><path d="M6.61 18.48l.39 1.92h4.23l.39-1.92"/><path d="M4.88 11.55l2.31-.77M8.54 11.75l2.31-.77M11.62 11.55l1.92-.57"/><path d="M13.54 7.9a4.23 4.23 0 1 1 6.15 3.85"/><path d="M16.04 6.36h.01M18.15 7.9h.01"/>
    </svg>
  );
}

export default ChaoLuonVinhIcon;
