// Chẩm chéo line icon (mâm cơm người Thái · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChamCheoThaiSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chẩm chéo". */
  title?: string;
};

/** Chẩm chéo, mâm cơm người Thái · Sơn La. Line icon on the 24 px grid. */
export function ChamCheoThaiSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Chẩm chéo", ...props }: ChamCheoThaiSonLaIconProps) {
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
      <path d="M4.4 12c0 5 3.2 7.6 7.6 7.6s7.6-2.6 7.6-7.6Z"/><path d="M4.4 12h15.2"/><path d="M3 7.6c1.4-1.8 4-2.4 5.6-1.6-1 1.4-3 2.4-5 2.6"/><path d="M14.4 7c1.6-2 4.2-2.6 6-1.8-1.2 1.6-3.4 2.6-5.4 2.6"/><path d="M2 21.4h20"/>
    </svg>
  );
}

export default ChamCheoThaiSonLaIcon;
