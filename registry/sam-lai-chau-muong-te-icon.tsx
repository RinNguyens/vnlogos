// Sâm Lai Châu line icon (Mường Tè, Sìn Hồ cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SamLaiChauMuongTeIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sâm Lai Châu". */
  title?: string;
};

/** Sâm Lai Châu, Mường Tè, Sìn Hồ cũ · Lai Châu. Line icon on the 24 px grid. */
export function SamLaiChauMuongTeIcon({ size = 24, color, strokeWidth = 1.75, title = "Sâm Lai Châu", ...props }: SamLaiChauMuongTeIconProps) {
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
      <path d="M12 18.6V6"/><path d="M12 11 7.4 9.4M12 11l4.6-1.6"/><path d="M7.4 9.4 3.4 7.2M7.4 9.4 3 11M7.4 9.4 5.6 5.4M16.6 9.4l4-2.2M16.6 9.4 21 11M16.6 9.4l1.8-4"/><circle cx="12" cy="4" r="1.6"/><path d="M5.4 19.6c2.2-1.4 4.4-1 6.6 0s4.4 1.4 6.6 0"/>
    </svg>
  );
}

export default SamLaiChauMuongTeIcon;
