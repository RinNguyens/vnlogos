// Mộc bản chùa Vĩnh Nghiêm line icon (Chùa Vĩnh Nghiêm, Yên Dũng · Bắc Ninh mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MocBanVinhNghiemIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mộc bản chùa Vĩnh Nghiêm". */
  title?: string;
};

/** Mộc bản chùa Vĩnh Nghiêm, Chùa Vĩnh Nghiêm, Yên Dũng · Bắc Ninh mới. Line icon on the 24 px grid. */
export function MocBanVinhNghiemIcon({ size = 24, color, strokeWidth = 1.75, title = "Mộc bản chùa Vĩnh Nghiêm", ...props }: MocBanVinhNghiemIconProps) {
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
      <path d="M2.4 12.8L13.2 9l5 3.4-10.6 4Z"/><path d="M2.4 12.8v1.6l5.2 3.6v-1.6M18.2 12.4v1.6l-10.6 4"/><path d="M6 12.6l0.8 0.6M8.4 11.8l0.8 0.6M10.8 11l0.8 0.6M8.4 13.6l0.8 0.6M10.8 12.8l0.8 0.6M13.2 12l0.8 0.6"/><path d="M13.4 18l7.4-2.2 1.2 4-7.4 2.2Z"/><path d="M17.6 4l3.4 2.6"/>
    </svg>
  );
}

export default MocBanVinhNghiemIcon;
