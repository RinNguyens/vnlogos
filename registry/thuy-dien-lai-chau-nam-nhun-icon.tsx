// Thuỷ điện Lai Châu line icon (sông Đà · Nậm Nhùn cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThuyDienLaiChauNamNhunIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thuỷ điện Lai Châu". */
  title?: string;
};

/** Thuỷ điện Lai Châu, sông Đà · Nậm Nhùn cũ · Lai Châu. Line icon on the 24 px grid. */
export function ThuyDienLaiChauNamNhunIcon({ size = 24, color, strokeWidth = 1.75, title = "Thuỷ điện Lai Châu", ...props }: ThuyDienLaiChauNamNhunIconProps) {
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
      <path d="M4 7c5-1.2 11-1.2 16 0l-1.4 12c-4.4-.8-8.8-.8-13.2 0Z"/><path d="M8.6 9.4v4.6M12 9.2v4.8M15.4 9.4v4.6"/><path d="M2 21h20"/><path d="M2 4.4h3M19 4.4h3"/>
    </svg>
  );
}

export default ThuyDienLaiChauNamNhunIcon;
