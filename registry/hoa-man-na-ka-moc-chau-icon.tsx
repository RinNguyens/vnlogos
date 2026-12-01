// Hoa mận Mộc Châu line icon (Nà Ka, Mu Náu · Mộc Châu · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoaManNaKaMocChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hoa mận Mộc Châu". */
  title?: string;
};

/** Hoa mận Mộc Châu, Nà Ka, Mu Náu · Mộc Châu · Sơn La. Line icon on the 24 px grid. */
export function HoaManNaKaMocChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Hoa mận Mộc Châu", ...props }: HoaManNaKaMocChauIconProps) {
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
      <path d="M2 6.4c4.6 1 8.4 4.6 11 12.6M9 10.4c1-2 2.6-3.4 4.6-4M13.4 15.6c2.6-.4 5-1.8 6.6-4"/><circle cx="5.4" cy="7.2" r="1.6"/><circle cx="14.4" cy="5" r="1.6"/><circle cx="20" cy="10.4" r="1.6"/><circle cx="11" cy="13" r="1.6"/>
    </svg>
  );
}

export default HoaManNaKaMocChauIcon;
