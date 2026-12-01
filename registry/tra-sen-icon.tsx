// Trà sen Tây Hồ line icon (Quảng An · Hà Nội), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TraSenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trà sen Tây Hồ". */
  title?: string;
};

/** Trà sen Tây Hồ, Quảng An · Hà Nội. Line icon on the 24 px grid. */
export function TraSenIcon({ size = 24, color, strokeWidth = 1.75, title = "Trà sen Tây Hồ", ...props }: TraSenIconProps) {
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
      <path d="M12 15c-2.6-1.6-3.4-5.4 0-9.6 3.4 4.2 2.6 8 0 9.6Z"/><path d="M12 15c-3.6.4-6.8-2-7.6-6 3.4-.4 6 1.4 7.6 6Z"/><path d="M12 15c3.6.4 6.8-2 7.6-6-3.4-.4-6 1.4-7.6 6Z"/><path d="M12 15v3"/><path d="M5 19.4c4.2 1.8 9.8 1.8 14 0"/>
    </svg>
  );
}

export default TraSenIcon;
