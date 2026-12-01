// Muối tôm Tây Ninh line icon (Gò Dầu, Hoà Thành · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MuoiTomTayNinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Muối tôm Tây Ninh". */
  title?: string;
};

/** Muối tôm Tây Ninh, Gò Dầu, Hoà Thành · Tây Ninh. Line icon on the 24 px grid. */
export function MuoiTomTayNinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Muối tôm Tây Ninh", ...props }: MuoiTomTayNinhIconProps) {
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
      <rect x="6.5" y="6.5" width="11" height="14.5" rx="2.5"/><rect x="5.5" y="3" width="13" height="3.5" rx="1"/><path d="M6.5 11.5h11"/><circle cx="10" cy="15" r="0.6"/><circle cx="14" cy="17.5" r="0.6"/><circle cx="13" cy="13.8" r="0.6"/>
    </svg>
  );
}

export default MuoiTomTayNinhIcon;
