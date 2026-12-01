// Chạm bạc Đồng Xâm line icon (Hồng Thái, Kiến Xương cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChamBacDongXamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chạm bạc Đồng Xâm". */
  title?: string;
};

/** Chạm bạc Đồng Xâm, Hồng Thái, Kiến Xương cũ · Hưng Yên. Line icon on the 24 px grid. */
export function ChamBacDongXamIcon({ size = 24, color, strokeWidth = 1.75, title = "Chạm bạc Đồng Xâm", ...props }: ChamBacDongXamIconProps) {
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
      <path d="M2.4 10.6c0-3.4 3.8-5.8 8.4-5.8s8.4 2.4 8.4 5.8-3.8 5.8-8.4 5.8-8.4-2.4-8.4-5.8Z"/><path d="M10.8 7.6V6.6M10.8 13.6v1M7.6 10.6h-1M14 10.6h1M8.6 8.6l-.8-.8M13 12.6l.8.8M13 8.6l.8-.8M8.6 12.6l-.8.8"/><circle cx="10.8" cy="10.6" r="1.2"/><path d="M14.4 21.2l5.4-5"/><path d="M18.4 14.2l3 3.2"/>
    </svg>
  );
}

export default ChamBacDongXamIcon;
