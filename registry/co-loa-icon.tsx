// Thành Cổ Loa line icon (Đông Anh · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CoLoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thành Cổ Loa". */
  title?: string;
};

/** Thành Cổ Loa, Đông Anh · Hà Nội. Line icon on the 24 px grid. */
export function CoLoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Thành Cổ Loa", ...props }: CoLoaIconProps) {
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
      <path d="M4.6 10.4c3.8-2.6 11-2.6 14.8 0"/><path d="M4.6 10.4l7.4 4.2 7.4-4.2"/><path d="M12 21V6.4"/><path d="M12 2.4l1.8 3.6h-3.6Z"/><path d="M10.4 16h3.2"/><circle cx="12" cy="12" r="10"/>
    </svg>
  );
}

export default CoLoaIcon;
