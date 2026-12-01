// Tắc xình Sán Chay line icon (Vĩnh An, Lệ Viễn (Sơn Động) · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TacXinhSanChaySonDongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tắc xình Sán Chay". */
  title?: string;
};

/** Tắc xình Sán Chay, Vĩnh An, Lệ Viễn (Sơn Động) · Bắc Ninh mới. Line icon on the 24 px grid. */
export function TacXinhSanChaySonDongIcon({ size = 24, color, strokeWidth = 1.75, title = "Tắc xình Sán Chay", ...props }: TacXinhSanChaySonDongIconProps) {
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
      <path d="M3.6 20.4 5 7M7.4 20.6 9.8 8.6M11.2 20.8l2.6-10"/><path d="M3 9.8l10 5"/><path d="M1.6 21h11.6"/><circle cx="18.6" cy="5" r="1.8"/><path d="M17 8h3.2l1.4 12.4h-6Z"/><path d="M16.4 12.6h4.4"/>
    </svg>
  );
}

export default TacXinhSanChaySonDongIcon;
