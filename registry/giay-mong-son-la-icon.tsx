// Nghề làm giấy Mông line icon (cộng đồng Mông nhiều huyện · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type GiayMongSonLaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nghề làm giấy Mông". */
  title?: string;
};

/** Nghề làm giấy Mông, cộng đồng Mông nhiều huyện · Sơn La. Line icon on the 24 px grid. */
export function GiayMongSonLaIcon({ size = 24, color, strokeWidth = 1.75, title = "Nghề làm giấy Mông", ...props }: GiayMongSonLaIconProps) {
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
      <path d="M3.4 6.6 13.6 8l-1.2 8.6-10.6-1.4Z"/><path d="M2.6 21 5 6.8M12 21l1.4-12.6"/><path d="M15.6 14.6h5.4l-.6 5.8h-4.2Z"/><path d="M17.4 14.4 20.6 6.4"/><path d="M2 21h20"/>
    </svg>
  );
}

export default GiayMongSonLaIcon;
