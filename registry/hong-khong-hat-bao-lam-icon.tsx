// Hồng không hạt Bảo Lâm line icon (Bảo Lâm · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HongKhongHatBaoLamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồng không hạt Bảo Lâm". */
  title?: string;
};

/** Hồng không hạt Bảo Lâm, Bảo Lâm · Lạng Sơn. Line icon on the 24 px grid. */
export function HongKhongHatBaoLamIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồng không hạt Bảo Lâm", ...props }: HongKhongHatBaoLamIconProps) {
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
      <path d="M12 7c4.4 0 7.4 3 7.2 7.2-.2 4-3.4 6.6-7.2 6.6s-7-2.6-7.2-6.6C4.6 10 7.6 7 12 7Z"/><path d="M8.4 7.8 12 9.6l3.6-1.8M10 6.4l2 1.2 2-1.2"/><path d="M12 7c0-1.6.6-2.6 1.6-3.2"/><path d="M14 4.6c1.6-1.4 3.6-1.4 5-.6-1.4 1.4-3.4 1.6-5 .6Z"/>
    </svg>
  );
}

export default HongKhongHatBaoLamIcon;
