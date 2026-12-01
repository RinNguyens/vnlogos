// Nghinh Ông Sông Đốc line icon (Sông Đốc · Trần Văn Thời · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NghinhOngSongDocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nghinh Ông Sông Đốc". */
  title?: string;
};

/** Nghinh Ông Sông Đốc, Sông Đốc · Trần Văn Thời · Cà Mau. Line icon on the 24 px grid. */
export function NghinhOngSongDocIcon({ size = 24, color, strokeWidth = 1.75, title = "Nghinh Ông Sông Đốc", ...props }: NghinhOngSongDocIconProps) {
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
      <path d="M2 15c3 1.4 14 1.4 20-1.4-.4 1.8-1.6 3.4-3.4 4H5c-1.6-.4-2.6-1.4-3-2.6Z"/><path d="M9 15V5"/><path d="M9 5.4l4 1.4-3 1 3 1.4-4 1"/><path d="M13 15v-3h5v3"/><path d="M12.4 12 15.5 10l3.1 2"/><path d="M2 21h20"/>
    </svg>
  );
}

export default NghinhOngSongDocIcon;
