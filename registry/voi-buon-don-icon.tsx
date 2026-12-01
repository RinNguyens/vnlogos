// Voi Buôn Đôn line icon (Buôn Đôn · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VoiBuonDonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Voi Buôn Đôn". */
  title?: string;
};

/** Voi Buôn Đôn, Buôn Đôn · Đắk Lắk. Line icon on the 24 px grid. */
export function VoiBuonDonIcon({ size = 24, color, strokeWidth = 1.75, title = "Voi Buôn Đôn", ...props }: VoiBuonDonIconProps) {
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
      <path d="M6.6 19v-3.4C5 14.6 4.6 12.6 5 10.4c.4-2.6 2.6-4 5-4 1.4 0 2.4.4 3.2.8 2.2-.8 5-.2 5.8 2.4.6 2 .2 4.2-.6 5.4V19"/><path d="M5 11.4c-1.6 1.6-2.2 4-1.6 6.4.2.8 1 1 1.6.4"/><path d="M8 9.4c1.6-.2 2.6 1.2 2.2 3-.2 1-1.2 1.4-2 .8"/><path d="M10.4 19v-2.6M15 19v-2.6"/>
    </svg>
  );
}

export default VoiBuonDonIcon;
