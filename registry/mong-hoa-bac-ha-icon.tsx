// Trang phục H'Mông hoa line icon (Bắc Hà · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MongHoaBacHaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trang phục H'Mông hoa". */
  title?: string;
};

/** Trang phục H'Mông hoa, Bắc Hà · Lào Cai. Line icon on the 24 px grid. */
export function MongHoaBacHaIcon({ size = 24, color, strokeWidth = 1.75, title = "Trang phục H'Mông hoa", ...props }: MongHoaBacHaIconProps) {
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
      <path d="M2 3h20"/><path d="M12 3v1.2"/><path d="M8.4 4.6 4 6l-.6 2.6 2.8.4 1.4-1v3.4h8.8V8l1.4 1 2.8-.4L19.6 6l-4.4-1.4"/><path d="M7.6 11 4.4 21h15.2l-3.2-10"/><path d="M5.8 16.4h12.4"/><path d="M10.8 11v10M13.2 11v10"/>
    </svg>
  );
}

export default MongHoaBacHaIcon;
