// Tết té nước người Lào line icon (Na Sang · Núa Ngam cũ · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TetTeNuocLaoNuaNgamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tết té nước người Lào". */
  title?: string;
};

/** Tết té nước người Lào, Na Sang · Núa Ngam cũ · Điện Biên. Line icon on the 24 px grid. */
export function TetTeNuocLaoNuaNgamIcon({ size = 24, color, strokeWidth = 1.75, title = "Tết té nước người Lào", ...props }: TetTeNuocLaoNuaNgamIconProps) {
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
      <path d="M4 11c0 5.4 3.4 8 8 8s8-2.6 8-8Z"/><path d="M4 11h16"/><path d="M7 7.4c-.8-1.4 0-2.6 1-2.6M17 7.4c.8-1.4 0-2.6-1-2.6M12 6.4V3"/><path d="M6 21.4h12"/>
    </svg>
  );
}

export default TetTeNuocLaoNuaNgamIcon;
