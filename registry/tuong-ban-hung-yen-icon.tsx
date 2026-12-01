// Tương Bần line icon (Bần Yên Nhân, Mỹ Hào cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TuongBanHungYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tương Bần". */
  title?: string;
};

/** Tương Bần, Bần Yên Nhân, Mỹ Hào cũ · Hưng Yên. Line icon on the 24 px grid. */
export function TuongBanHungYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Tương Bần", ...props }: TuongBanHungYenIconProps) {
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
      <path d="M5 10.6c-1.8 1-2.4 3.8-1.8 6 .6 2.2 2.2 3.2 4.4 3.2h3.6c2.2 0 3.8-1 4.4-3.2.6-2.2 0-5-1.8-6"/><path d="M4.6 10.6c0 1.4 10.4 1.4 10.4 0s-10.4-1.4-10.4 0Z"/><path d="M16 9.6c2.4.6 3.8 2.6 3.8 5.2 0 2-.8 3.4-2.2 4"/><path d="M14.6 7.8c1.4-2 4.6-2 6 0Z"/><path d="M10 10.4l4.2-6"/>
    </svg>
  );
}

export default TuongBanHungYenIcon;
