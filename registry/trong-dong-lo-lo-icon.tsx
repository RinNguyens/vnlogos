// Trống đồng Lô Lô line icon (Lũng Cú · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrongDongLoLoIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trống đồng Lô Lô". */
  title?: string;
};

/** Trống đồng Lô Lô, Lũng Cú · Tuyên Quang. Line icon on the 24 px grid. */
export function TrongDongLoLoIcon({ size = 24, color, strokeWidth = 1.75, title = "Trống đồng Lô Lô", ...props }: TrongDongLoLoIconProps) {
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
      <path d="M2 8.6c0-.9 2.2-1.6 5-1.6s5 .7 5 1.6-2.2 1.6-5 1.6-5-.7-5-1.6Z"/><path d="M2 8.6c0 1.6.8 2.6 1.4 3.8-.4 2.4-.8 5-1 8.2h9.2c-.2-3.2-.6-5.8-1-8.2.6-1.2 1.4-2.2 1.4-3.8"/><path d="M14 12c0-.7 1.8-1.2 4-1.2s4 .5 4 1.2-1.8 1.2-4 1.2-4-.5-4-1.2Z"/><path d="M14 12c0 1.2.6 2 1 2.8-.2 1.8-.6 3.6-.8 5.8h7.6c-.2-2.2-.6-4-.8-5.8.4-.8 1-1.6 1-2.8"/><path d="M3.4 12.4h7.2M15 14.8h6"/>
    </svg>
  );
}

export default TrongDongLoLoIcon;
