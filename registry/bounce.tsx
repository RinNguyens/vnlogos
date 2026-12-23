// Bounce logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxNC43Ij48cGF0aCBzdHJva2UtbGluZWpvaW49InJvdW5kIiBkPSJNOTMuMiA3M2gyNC41bTM5LjEgOS44LTYzLjYgMjMuNG02My42IDM2LjNMOTMuMiAxNjZtNjMuNiA5LjhoLTI0LjUiLz48cGF0aCBzdHJva2UtbGluZWpvaW49ImJldmVsIiBkPSJtMTU2LjggMTEyLjEtNjMuNiAyNC41Ii8+PC9nPjwvc3ZnPgo=";

export type BounceLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Bounce, brand colour #FFFFFF. */
export function BounceLogo({ size = 48, alt = "Bounce", style, ...props }: BounceLogoProps) {
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default BounceLogo;
