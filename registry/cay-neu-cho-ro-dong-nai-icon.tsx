// Cây nêu Sayangva line icon (Xuân Lộc, Long Khánh cũ · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CayNeuChoRoDongNaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cây nêu Sayangva". */
  title?: string;
};

/** Cây nêu Sayangva, Xuân Lộc, Long Khánh cũ · Đồng Nai. Line icon on the 24 px grid. */
export function CayNeuChoRoDongNaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Cây nêu Sayangva", ...props }: CayNeuChoRoDongNaiIconProps) {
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
      <path d="M12 21V8"/><path d="M12 8 8 3M12 8l-1.5-5.5M12 8l1.5-5.5M12 8l4-5"/><path d="M12 11.5 6 10.5M12 11.5l6-1"/><path d="M5 21v-3.5L6.5 15 8 17.5V21M16.5 21v-5M19 21v-4"/><path d="M3 21h18"/>
    </svg>
  );
}

export default CayNeuChoRoDongNaiIcon;
