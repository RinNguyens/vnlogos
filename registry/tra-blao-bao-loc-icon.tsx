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
      <path d="M4 13h16c0 4.4-3.6 7-8 7s-8-2.6-8-7Z"/><path d="M12 13V6"/><path d="M12 6c-.6-1.8 0-3.4 1-4.4.8 1.6.6 3.2-1 4.4Z"/><path d="M12 9.4C10.4 8 8 8 6.4 9.2c1.6 1.4 4 1.4 5.6.2ZM12 10.6c1.6-1.4 4-1.6 5.6-.4-1.6 1.4-4 1.6-5.6.4Z"/>
    </svg>
  );
}

export default TraBlaoBaoLocIcon;
