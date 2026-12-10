// IFTTT logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgOC44MmgyLjAyNHY2LjM2SDB6bTExLjU2NiAwaC0zLjQ3djIuMDI0aDEuNDQ2djQuMzM3aDIuMDI0di00LjMzN2gxLjQ0NlY4Ljgyem01LjQ5NCAwaC0zLjQ3djIuMDI0aDEuNDQ2djQuMzM3aDIuMDI0di00LjMzN2gxLjQ0NlY4Ljgyem01LjQ5NCAwaC0zLjQ3djIuMDI0aDEuNDQ2djQuMzM3aDIuMDI0di00LjMzN0gyNFY4Ljgyek03LjUxOCAxMC44NDNWOC44MkgyLjg5MnY2LjM2aDIuMDI0di0xLjczNEg2LjY1di0yLjAyNEg0LjkxNnYtLjU3OHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgOC44MmgyLjAyNHY2LjM2SDB6bTExLjU2NiAwaC0zLjQ3djIuMDI0aDEuNDQ2djQuMzM3aDIuMDI0di00LjMzN2gxLjQ0NlY4Ljgyem01LjQ5NCAwaC0zLjQ3djIuMDI0aDEuNDQ2djQuMzM3aDIuMDI0di00LjMzN2gxLjQ0NlY4Ljgyem01LjQ5NCAwaC0zLjQ3djIuMDI0aDEuNDQ2djQuMzM3aDIuMDI0di00LjMzN0gyNFY4Ljgyek03LjUxOCAxMC44NDNWOC44MkgyLjg5MnY2LjM2aDIuMDI0di0xLjczNEg2LjY1di0yLjAyNEg0LjkxNnYtLjU3OHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCA4LjgyaDIuMDI0djYuMzZIMHptMTEuNTY2IDBoLTMuNDd2Mi4wMjRoMS40NDZ2NC4zMzdoMi4wMjR2LTQuMzM3aDEuNDQ2VjguODJ6bTUuNDk0IDBoLTMuNDd2Mi4wMjRoMS40NDZ2NC4zMzdoMi4wMjR2LTQuMzM3aDEuNDQ2VjguODJ6bTUuNDk0IDBoLTMuNDd2Mi4wMjRoMS40NDZ2NC4zMzdoMi4wMjR2LTQuMzM3SDI0VjguODJ6TTcuNTE4IDEwLjg0M1Y4LjgySDIuODkydjYuMzZoMi4wMjR2LTEuNzM0SDYuNjV2LTIuMDI0SDQuOTE2di0uNTc4eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type IftttLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** IFTTT, brand colour #000000. */
export function IftttLogo({ size = 48, variant = "icon", color = "currentColor", alt = "IFTTT", style, ...props }: IftttLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default IftttLogo;
