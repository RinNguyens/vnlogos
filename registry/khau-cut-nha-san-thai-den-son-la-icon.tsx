// Nhà sàn Thái đen line icon (các bản Thái đen quanh TP Sơn La cũ · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhauCutNhaSanThaiDenSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà sàn Thái đen". */
  title?: string;
};

/** Nhà sàn Thái đen, các bản Thái đen quanh TP Sơn La cũ · Sơn La. Line icon on the 24 px grid. */
export function KhauCutNhaSanThaiDenSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà sàn Thái đen", ...props }: KhauCutNhaSanThaiDenSonLaIconProps) {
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
      <path d="M2.6 12.4C2.6 8 6.6 6 12 6s9.4 2 9.4 6.4c-4-.6-14.8-.6-18.8 0Z"/><path d="M5.6 7.6 8 3.6M8 7.6 5.6 3.6M16 7.6l2.4-4M18.4 7.6 16 3.6"/><path d="M5 12.4v3h14v-3M6 15.4V20M18 15.4V20"/><path d="M2 20h20"/>
    </svg>
  );
}

export default KhauCutNhaSanThaiDenSonLaIcon;
