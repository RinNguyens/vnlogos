// Căn cứ Trung ương Cục line icon (Tân Lập (Tân Biên cũ) · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrungUongCucTanBienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Căn cứ Trung ương Cục". */
  title?: string;
};

/** Căn cứ Trung ương Cục, Tân Lập (Tân Biên cũ) · Tây Ninh. Line icon on the 24 px grid. */
export function TrungUongCucTanBienIcon({ size = 24, color, strokeWidth = 1.75, title = "Căn cứ Trung ương Cục", ...props }: TrungUongCucTanBienIconProps) {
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
      <path d="M3 21V6M21 21V6"/><path d="M2 6c2-2 4-.5 6-2 2 1.5 4-.5 6 1 2-1.5 4 0 6-1"/><path d="M7.5 13.5 12 8.5l4.5 5"/><path d="M8.5 13v6.5h7V13"/><path d="M11 19.5v-3h2v3"/><path d="M2 21h20"/>
    </svg>
  );
}

export default TrungUongCucTanBienIcon;
