// Cây bông Pồn Pôông line icon (Cao Ngọc, Ngọc Lặc · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CayBongPonPoongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cây bông Pồn Pôông". */
  title?: string;
};

/** Cây bông Pồn Pôông, Cao Ngọc, Ngọc Lặc · Thanh Hoá. Line icon on the 24 px grid. */
export function CayBongPonPoongIcon({ size = 24, color, strokeWidth = 1.75, title = "Cây bông Pồn Pôông", ...props }: CayBongPonPoongIconProps) {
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
      <path d="M12 2v19"/><path d="M9 5h6M7.4 8.6h9.2M5.8 12.2h12.4M4.2 15.8h15.6"/><path d="M9.6 5v1.6M14.4 5v1.6M8.2 8.6v1.6M15.8 8.6v1.6M6.6 12.2v1.6M9.4 12.2v1.6M14.6 12.2v1.6M17.4 12.2v1.6M5 15.8v1.6M8.4 15.8v1.6M15.6 15.8v1.6M19 15.8v1.6"/><path d="M3 21h18"/>
    </svg>
  );
}

export default CayBongPonPoongIcon;
