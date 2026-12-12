// Trà B'Lao line icon (Bảo Lộc · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TraBlaoBaoLocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trà B'Lao". */
  title?: string;
};

/** Trà B'Lao, Bảo Lộc · Lâm Đồng. Line icon on the 24 px grid. */
export function TraBlaoBaoLocIcon({ size = 24, color, strokeWidth = 1.75, title = "Trà B'Lao", ...props }: TraBlaoBaoLocIconProps) {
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
      <path d="M4 13.5h16c0 4.4-3.6 7-8 7s-8-2.6-8-7Z"/><path d="M12 13.5V6.5"/><path d="M12 6.5c-0.6-1.8 0-3.4 1-4.4 0.8 1.6 0.6 3.2-1 4.4Z"/><path d="M12 9.9C10.4 8.5 8 8.5 6.4 9.7c1.6 1.4 4 1.4 5.6 0.2ZM12 11.1c1.6-1.4 4-1.6 5.6-0.4-1.6 1.4-4 1.6-5.6 0.4Z"/>
    </svg>
  );
}

export default TraBlaoBaoLocIcon;
