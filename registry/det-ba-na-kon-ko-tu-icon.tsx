// Nhuộm sợi, dệt vải Ba Na line icon (Làng Kon Kơ Tu · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DetBaNaKonKoTuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhuộm sợi, dệt vải Ba Na". */
  title?: string;
};

/** Nhuộm sợi, dệt vải Ba Na, Làng Kon Kơ Tu · Quảng Ngãi. Line icon on the 24 px grid. */
export function DetBaNaKonKoTuIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhuộm sợi, dệt vải Ba Na", ...props }: DetBaNaKonKoTuIconProps) {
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
      <path d="M8 9a6 6 0 1 1 0 12a6 6 0 0 1 0-12Z"/><path d="M8 15l-4-4M8 15h6M8 15v-6"/><path d="M14 3h8"/><path d="M16 3v9M19 3v11"/>
    </svg>
  );
}

export default DetBaNaKonKoTuIcon;
