// Gác chuông chùa Keo line icon (Duy Nhất, Vũ Thư cũ · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChuaKeoThaiBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Gác chuông chùa Keo". */
  title?: string;
};

/** Gác chuông chùa Keo, Duy Nhất, Vũ Thư cũ · Hưng Yên. Line icon on the 24 px grid. */
export function ChuaKeoThaiBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Gác chuông chùa Keo", ...props }: ChuaKeoThaiBinhIconProps) {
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
      <path d="M8 6.6c1.2 0 2-.8 2.4-2h3.2c.4 1.2 1.2 2 2.4 2Z"/><path d="M6 11.2c1.6 0 2.8-1 3.2-2.4h5.6c.4 1.4 1.6 2.4 3.2 2.4Z"/><path d="M3.4 15.8c2 0 3.4-1.2 4-2.6h9.2c.6 1.4 2 2.6 4 2.6Z"/><path d="M10 6.6v2.2M14 6.6v2.2M8.6 11.2v2M15.4 11.2v2"/><path d="M6.4 15.8V20h11.2v-4.2"/><path d="M12 4.6V2.4"/><path d="M3 20h18"/>
    </svg>
  );
}

export default ChuaKeoThaiBinhIcon;
