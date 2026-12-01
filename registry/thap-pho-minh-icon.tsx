// Tháp Phổ Minh line icon (Thành Nam · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapPhoMinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp Phổ Minh". */
  title?: string;
};

/** Tháp Phổ Minh, Thành Nam · Ninh Bình mới. Line icon on the 24 px grid. */
export function ThapPhoMinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp Phổ Minh", ...props }: ThapPhoMinhIconProps) {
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
      <path d="M5 20.5h14"/><path d="M8.5 20.5V17h7v3.5M9.1 17v-3h5.8v3M9.6 14v-3h4.8v3M10.1 11V8h3.8v3M10.6 8V5.6h2.8V8"/><path d="M7.4 17.1c.4 0 .6-.1.6-.1h8s.2.1.6.1M8 14h8M8.6 11h6.8M9.2 8h5.6"/><path d="M12 5.6c0-1 .6-1.6.6-2.6M12 5.6c0-1-.6-1.6-.6-2.6"/>
    </svg>
  );
}

export default ThapPhoMinhIcon;
