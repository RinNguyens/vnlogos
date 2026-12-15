// Gumroad logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZjkwZTgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBBMTIgMTIgMCAwIDAgMCAxMmExMiAxMiAwIDAgMCAxMiAxMiAxMiAxMiAwIDAgMCAxMi0xMkExMiAxMiAwIDAgMCAxMiAwbS0uMDA3IDUuMTJjNC40OCAwIDUuOTk1IDMuMDI1IDYuMDY0IDQuNzQ0aC0zLjIzOWMtLjA2OS0uOTYyLS44OTctMi40MDYtMi44OTYtMi40MDYtMi4xMzYgMC0zLjUxNCAxLjg1Ny0zLjUxNCA0LjEyNnMxLjM3OCA0LjEyNSAzLjUxNCA0LjEyNWMxLjkzIDAgMi43NTgtMS41MTIgMy4xMDMtMy4wMjVoLTMuMTAzdi0xLjIzOGg2LjUwOXY2LjMyN2gtMi44NTV2LTMuOTg5Yy0uMjA3IDEuNDQ0LTEuMTAyIDQuMjY0LTQuNjE3IDQuMjY0LTMuNTE2IDAtNS41ODQtMi44Mi01LjU4NC02LjMyNiAwLTMuNjQ1IDIuMjc2LTYuNjAyIDYuNjE4LTYuNjAyIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEExMiAxMiAwIDAgMCAwIDEyYTEyIDEyIDAgMCAwIDEyIDEyIDEyIDEyIDAgMCAwIDEyLTEyQTEyIDEyIDAgMCAwIDEyIDBtMCA1LjEyYzQuNDcgMCA1Ljk5IDMuMDMgNi4wNiA0Ljc0aC0zLjI0Yy0uMDctLjk2LS45LTIuNC0yLjktMi40LTIuMTMgMC0zLjUxIDEuODYtMy41MSA0LjEyczEuMzggNC4xMyAzLjUxIDQuMTNjMS45MyAwIDIuNzYtMS41MSAzLjEtMy4wM2gtMy4xdi0xLjIzaDYuNTF2Ni4zMmgtMi44NXYtMy45OWMtLjIxIDEuNDUtMS4xIDQuMjctNC42MiA0LjI3cy01LjU5LTIuODItNS41OS02LjMzYzAtMy42NCAyLjI4LTYuNiA2LjYyLTYuNiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GumroadLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gumroad, brand colour #FF90E8. */
export function GumroadLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gumroad", style, ...props }: GumroadLogoProps) {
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

export default GumroadLogo;
