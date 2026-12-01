// Bia Ma nhai Lê Thái Tổ line icon (Vách núi Phja Tém · Hoà An cũ · Cao Bằng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BiaMaNhaiCaoBangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bia Ma nhai Lê Thái Tổ". */
  title?: string;
};

/** Bia Ma nhai Lê Thái Tổ, Vách núi Phja Tém · Hoà An cũ · Cao Bằng. Line icon on the 24 px grid. */
export function BiaMaNhaiCaoBangIcon({ size = 24, color, strokeWidth = 1.75, title = "Bia Ma nhai Lê Thái Tổ", ...props }: BiaMaNhaiCaoBangIconProps) {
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
      <path d="M2.6 21 3.6 9 6 6.4 7 3.4l3.4.8L13 2.6l3 1.6 2.6 0L20 7.6l1.4 13.4"/><path d="M8.4 8.2h7.2v8H8.4Z"/><path d="M10.4 10v4.4M12 10v4.4M13.6 10v2.8"/><path d="M2 21h20"/><path d="M9.6 21v-2.2h4.8V21"/>
    </svg>
  );
}

export default BiaMaNhaiCaoBangIcon;
