// Ông đồ viết câu đối line icon (Phố ông đồ, Văn Miếu (Hà Nội) · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type OngDoCauDoiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ông đồ viết câu đối". */
  title?: string;
};

/** Ông đồ viết câu đối, Phố ông đồ, Văn Miếu (Hà Nội) · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function OngDoCauDoiIcon({ size = 24, color, strokeWidth = 1.75, title = "Ông đồ viết câu đối", ...props }: OngDoCauDoiIconProps) {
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
      <circle cx="7.4" cy="8" r="2.4"/><path d="M4.2 3.6h6.4a1.3 1.3 0 0 1 0 2.6H4.2a1.3 1.3 0 0 1 0-2.6Z"/><path d="M5.4 11.2C3.6 13 2.8 15.8 3 19"/><path d="M8.4 11.6l3.8 3"/><path d="M12.4 12.2l1.4 4"/><path d="M2 19h19.6M9.8 19l1.2-2.8h10.2"/><path d="M16.4 2.4h5M17.4 2.4v9.6h3.2V2.4M16.6 12h4.6"/>
    </svg>
  );
}

export default OngDoCauDoiIcon;
