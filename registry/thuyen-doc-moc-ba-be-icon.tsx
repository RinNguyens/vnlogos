// Thuyền độc mộc Ba Bể line icon (Hồ Ba Bể · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThuyenDocMocBaBeIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thuyền độc mộc Ba Bể". */
  title?: string;
};

/** Thuyền độc mộc Ba Bể, Hồ Ba Bể · Thái Nguyên. Line icon on the 24 px grid. */
export function ThuyenDocMocBaBeIcon({ size = 24, color, strokeWidth = 1.75, title = "Thuyền độc mộc Ba Bể", ...props }: ThuyenDocMocBaBeIconProps) {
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
      <path d="M2 13c4 2.4 16 2.4 20 0-.6 2-3.4 3.4-10 3.4S2.6 15 2 13Z"/><path d="M6.6 6.4l2.4 9M15.6 6.4l2 8.6"/><path d="M3 20c3 1 6 1 9 0s6-1 9 0"/>
    </svg>
  );
}

export default ThuyenDocMocBaBeIcon;
