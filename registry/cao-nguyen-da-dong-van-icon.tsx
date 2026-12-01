// Cao nguyên đá Đồng Văn line icon (Quản Bạ · Yên Minh · Đồng Văn · Mèo Vạc · Tuyên Quang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaoNguyenDaDongVanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cao nguyên đá Đồng Văn". */
  title?: string;
};

/** Cao nguyên đá Đồng Văn, Quản Bạ · Yên Minh · Đồng Văn · Mèo Vạc · Tuyên Quang. Line icon on the 24 px grid. */
export function CaoNguyenDaDongVanIcon({ size = 24, color, strokeWidth = 1.75, title = "Cao nguyên đá Đồng Văn", ...props }: CaoNguyenDaDongVanIconProps) {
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
      <path d="M2 20.6 4 13l1.6 2.4L7.6 9.6 9.6 15l1-2 1.4 7.6"/><path d="M14.4 20.6l1.4-5.6 1.4 1.6 1.6-5 1.4 3.8 1.8 5.2"/><path d="M12.6 20.6V8.4"/><path d="M12.6 13.4c-1.6-1.4-3.2-1.6-4.4-1.2M12.6 10.6c1.4-1.6 3-2 4.4-1.6"/><path d="M1.6 20.6h20.8"/>
    </svg>
  );
}

export default CaoNguyenDaDongVanIcon;
