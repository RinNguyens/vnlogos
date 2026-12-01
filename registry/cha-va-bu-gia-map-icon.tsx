// Chà vá Bù Gia Mập line icon (Bù Gia Mập · Đồng Nai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChaVaBuGiaMapIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chà vá Bù Gia Mập". */
  title?: string;
};

/** Chà vá Bù Gia Mập, Bù Gia Mập · Đồng Nai. Line icon on the 24 px grid. */
export function ChaVaBuGiaMapIcon({ size = 24, color, strokeWidth = 1.75, title = "Chà vá Bù Gia Mập", ...props }: ChaVaBuGiaMapIconProps) {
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
      <circle cx="11" cy="6" r="2.5"/><path d="M8.5 15.5c-.5-3 0-6 2.5-6.5 2.5.5 3.5 3 3 6.5Z"/><path d="M2 15.5h20"/><path d="M9.5 15.5v3M12 15.5v3"/><path d="M14 15.5c1 2 0 4 1 5.5"/>
    </svg>
  );
}

export default ChaVaBuGiaMapIcon;
