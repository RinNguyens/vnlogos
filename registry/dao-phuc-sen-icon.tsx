// Dao rèn Phúc Sen line icon (Phúc Sen · Quảng Hoà cũ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DaoPhucSenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dao rèn Phúc Sen". */
  title?: string;
};

/** Dao rèn Phúc Sen, Phúc Sen · Quảng Hoà cũ · Cao Bằng. Line icon on the 24 px grid. */
export function DaoPhucSenIcon({ size = 24, color, strokeWidth = 1.75, title = "Dao rèn Phúc Sen", ...props }: DaoPhucSenIconProps) {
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
      <path d="M2.6 12h12.6c1.8 0 3.4.8 4.4 2.2h-3.8L14.6 16H8.4L7 14c-1.8-.4-3.4-1-4.4-2Z"/><path d="M8.4 16l-1.6 4.6h10.4L15.6 16"/><path d="M4 10.4c3-.8 6.2-.8 9.4 0"/><path d="M13.6 2.4l5.6 5.6"/><path d="M12.4 5.2l3-3 2.4 2.4-3 3Z"/>
    </svg>
  );
}

export default DaoPhucSenIcon;
