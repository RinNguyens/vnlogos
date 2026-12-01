// Trang phục người Lào line icon (Núa Ngam, Na Sang · huyện Điện Biên cũ · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TrangPhucLaoDienBienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trang phục người Lào". */
  title?: string;
};

/** Trang phục người Lào, Núa Ngam, Na Sang · huyện Điện Biên cũ · Điện Biên. Line icon on the 24 px grid. */
export function TrangPhucLaoDienBienIcon({ size = 24, color, strokeWidth = 1.75, title = "Trang phục người Lào", ...props }: TrangPhucLaoDienBienIconProps) {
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
      <path d="M7.6 10.6h8.8l.6 10.4H7Z"/><path d="M7.2 16.6h9.6M7.1 18.8h9.8"/><path d="M12 2.6 8.6 3.4 5 5.4l-.6 3 2.2.4.6-1.4.4 3.2h8.8l.4-3.2.6 1.4 2.2-.4-.6-3-3.6-2-3.4-.8"/><path d="M12 3.4v7.2"/>
    </svg>
  );
}

export default TrangPhucLaoDienBienIcon;
