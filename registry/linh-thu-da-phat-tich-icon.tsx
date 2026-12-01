// Linh thú đá Phật Tích line icon (Chùa Phật Tích, Tiên Du · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LinhThuDaPhatTichIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Linh thú đá Phật Tích". */
  title?: string;
};

/** Linh thú đá Phật Tích, Chùa Phật Tích, Tiên Du · Bắc Ninh mới. Line icon on the 24 px grid. */
export function LinhThuDaPhatTichIcon({ size = 24, color, strokeWidth = 1.75, title = "Linh thú đá Phật Tích", ...props }: LinhThuDaPhatTichIconProps) {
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
      <path d="M4 16.6c-.4-4.4 2.2-7.8 7-8 3.2-.2 5 .6 6 2"/><path d="M15.4 9.6c1.4-2 4.4-1.8 5 .6.6 2.2-.4 4-1 5.4-.4 1-.2 2 .6 2.4"/><path d="M15.6 10c-.8 1.4-.6 3 .4 4"/><path d="M4 16.6h3.4M13 16.6h4"/><path d="M3 19.8h18M4.4 16.6l-.6 3.2M19.6 16.6l.6 3.2"/>
    </svg>
  );
}

export default LinhThuDaPhatTichIcon;
