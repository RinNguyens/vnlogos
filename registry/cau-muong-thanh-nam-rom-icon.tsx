// Cầu Mường Thanh line icon (sông Nậm Rốm · TP Điện Biên Phủ cũ · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauMuongThanhNamRomIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu Mường Thanh". */
  title?: string;
};

/** Cầu Mường Thanh, sông Nậm Rốm · TP Điện Biên Phủ cũ · Điện Biên. Line icon on the 24 px grid. */
export function CauMuongThanhNamRomIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu Mường Thanh", ...props }: CauMuongThanhNamRomIconProps) {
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
      <path d="M3 8.6h18v5.6H3Z"/><path d="M3 8.6l3.6 5.6 3.6-5.6 3.6 5.6 3.6-5.6 3.6 5.6"/><path d="M2 18c2-1.2 4-1.2 6 0s4 1.2 6 0 4-1.2 6 0"/>
    </svg>
  );
}

export default CauMuongThanhNamRomIcon;
