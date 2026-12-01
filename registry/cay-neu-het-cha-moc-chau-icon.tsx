// Lễ hội Hết Chá line icon (bản Áng · phường Mộc Sơn · Sơn La), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CayNeuHetChaMocChauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lễ hội Hết Chá". */
  title?: string;
};

/** Lễ hội Hết Chá, bản Áng · phường Mộc Sơn · Sơn La. Line icon on the 24 px grid. */
export function CayNeuHetChaMocChauIcon({ size = 24, color, strokeWidth = 1.75, title = "Lễ hội Hết Chá", ...props }: CayNeuHetChaMocChauIconProps) {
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
      <path d="M12 21.4V2.6"/><path d="M12 5.4 8.4 7v1.6M12 8.4l3.6 1.6v1.6M12 11.6 8 13.2v1.6M12 14.8l4 1.6v1.4"/><circle cx="8.4" cy="9.6" r="1"/><circle cx="15.6" cy="12.6" r="1"/><circle cx="8" cy="15.8" r="1"/><path d="M9.6 21.4h4.8"/>
    </svg>
  );
}

export default CayNeuHetChaMocChauIcon;
