// Nghinh Ông Thắng Tam line icon (Thắng Tam · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NghinhOngThangTamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nghinh Ông Thắng Tam". */
  title?: string;
};

/** Nghinh Ông Thắng Tam, Thắng Tam · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function NghinhOngThangTamIcon({ size = 24, color, strokeWidth = 1.75, title = "Nghinh Ông Thắng Tam", ...props }: NghinhOngThangTamIconProps) {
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
      <path d="M3 14.5h18l-2.5 4.5H6Z"/><path d="M12 14.5V3.5"/><path d="M12 3.5l4 1.5-4 1.5M12 7.5l3 1.2-3 1.2"/><circle cx="6.8" cy="16.5" r="0.6"/><path d="M2.5 21.5h19"/>
    </svg>
  );
}

export default NghinhOngThangTamIcon;
