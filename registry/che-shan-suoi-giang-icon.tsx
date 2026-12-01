// Chè Shan tuyết Suối Giàng line icon (Suối Giàng · Văn Chấn · Lào Cai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CheShanSuoiGiangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chè Shan tuyết Suối Giàng". */
  title?: string;
};

/** Chè Shan tuyết Suối Giàng, Suối Giàng · Văn Chấn · Lào Cai. Line icon on the 24 px grid. */
export function CheShanSuoiGiangIcon({ size = 24, color, strokeWidth = 1.75, title = "Chè Shan tuyết Suối Giàng", ...props }: CheShanSuoiGiangIconProps) {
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
      <path d="M10.4 21c.6-2.8 0-5-1.4-6.8M13.6 21c-.4-2.6.2-4.8 1.6-6.6M12 21v-6.8"/><path d="M5.4 14.4C3 13.6 2.6 10.4 4.6 9.2 4.4 6.2 7.6 4.4 10 5.4 11.4 3.4 15 3.6 16 5.8c2.6-.4 4.6 2 3.8 4.4 1.6 1.6.6 4.4-1.6 4.4Z"/><path d="M2 21h20"/>
    </svg>
  );
}

export default CheShanSuoiGiangIcon;
