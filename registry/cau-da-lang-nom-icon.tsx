// Cầu đá làng Nôm line icon (Đại Đồng, Văn Lâm cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CauDaLangNomIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cầu đá làng Nôm". */
  title?: string;
};

/** Cầu đá làng Nôm, Đại Đồng, Văn Lâm cũ · Hưng Yên. Line icon on the 24 px grid. */
export function CauDaLangNomIcon({ size = 24, color, strokeWidth = 1.75, title = "Cầu đá làng Nôm", ...props }: CauDaLangNomIconProps) {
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
      <path d="M2 17.2c3-1 5-6.2 10-6.6 5 .4 7 5.6 10 6.6"/><path d="M7.4 17.2a4.6 4.6 0 0 1 9.2 0"/><path d="M2 17.2h5.4M16.6 17.2H22"/><path d="M8.8 19.8c1.8 1.4 4.6 1.4 6.4 0"/><path d="M5.6 14.6v-1M8.8 12.2v-1M15.2 12.2v-1M18.4 14.6v-1"/>
    </svg>
  );
}

export default CauDaLangNomIcon;
