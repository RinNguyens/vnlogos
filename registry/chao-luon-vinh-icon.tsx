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
      <path d="M2.6 12h14.8c0 3.8-3.2 6.6-7.4 6.6S2.6 15.8 2.6 12Z"/><path d="M7.4 18.4l.4 2h4.4l.4-2"/><path d="M5.6 11.2l2.4-.8M9.4 11.4l2.4-.8M12.6 11.2l2-.6"/><path d="M14.6 7.4a4.4 4.4 0 1 1 6.4 4"/><path d="M17.2 5.8h.01M19.4 7.4h.01"/>
    </svg>
  );
}

export default ChaoLuonVinhIcon;
