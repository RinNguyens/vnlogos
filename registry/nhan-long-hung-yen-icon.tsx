// Nhãn lồng Hưng Yên line icon (Phố Hiến · Khoái Châu · Hưng Yên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhanLongHungYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhãn lồng Hưng Yên". */
  title?: string;
};

/** Nhãn lồng Hưng Yên, Phố Hiến · Khoái Châu · Hưng Yên. Line icon on the 24 px grid. */
export function NhanLongHungYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhãn lồng Hưng Yên", ...props }: NhanLongHungYenIconProps) {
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
      <path d="M12 5.4c-3.8.4-6 3.8-6 8V19h12v-5.6c0-4.2-2.2-7.6-6-8Z"/><path d="M6.4 14.4l6-6.2M7.6 19l9.6-9.8M17.6 14.4l-6-6.2M16.4 19 6.8 9.2"/><path d="M5 19.4h14"/><path d="M12 5.4V2.4"/><path d="M12 2.6c-1.8-1.4-4-1.4-5.6-.4M12 2.6c1.8-1.4 4-1.4 5.6-.4"/>
    </svg>
  );
}

export default NhanLongHungYenIcon;
