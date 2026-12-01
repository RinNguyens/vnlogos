// Gỏi lá Kon Tum line icon (Thành phố Kon Tum cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GoiLaKonTumIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gỏi lá Kon Tum". */
  title?: string;
};

/** Gỏi lá Kon Tum, Thành phố Kon Tum cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function GoiLaKonTumIcon({ size = 24, color, strokeWidth = 1.75, title = "Gỏi lá Kon Tum", ...props }: GoiLaKonTumIconProps) {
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
      <path d="M12 3a9 9 0 1 1 0 18a9 9 0 0 1 0-18Z"/><path d="M12 6c1 1.6 1 3.4 0 5-1-1.6-1-3.4 0-5Z"/><path d="M6 12c1.6-1 3.4-1 5 0-1.6 1-3.4 1-5 0Z"/><path d="M7.6 7.6c1.8.4 3 1.6 3.4 3.4-1.8-.4-3-1.6-3.4-3.4Z"/><path d="M14 15.4a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 0 0-3.6 0Z"/>
    </svg>
  );
}

export default GoiLaKonTumIcon;
