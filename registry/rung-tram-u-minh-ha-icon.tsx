// Rừng tràm U Minh Hạ line icon (U Minh · Trần Văn Thời · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type RungTramUMinhHaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Rừng tràm U Minh Hạ". */
  title?: string;
};

/** Rừng tràm U Minh Hạ, U Minh · Trần Văn Thời · Cà Mau. Line icon on the 24 px grid. */
export function RungTramUMinhHaIcon({ size = 24, color, strokeWidth = 1.75, title = "Rừng tràm U Minh Hạ", ...props }: RungTramUMinhHaIconProps) {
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
      <path d="M5 17V6M12 17V4M19 17V7"/><path d="M5 6 3.4 4.6M5 8l1.6-1.4M12 4l-1.6-1.4M12 6.4l1.6-1.4M19 7l1.6-1.4M19 9.4l-1.6-1.4"/><path d="M2 17h20"/><path d="M5 20v1.4M12 20v1.4M19 20v1.4"/>
    </svg>
  );
}

export default RungTramUMinhHaIcon;
