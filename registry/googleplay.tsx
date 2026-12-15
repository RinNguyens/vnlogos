// Google Play logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4MyI+PHRpdGxlPkdvb2dsZSBQbGF5PC90aXRsZT48cGF0aCBmaWxsPSIjZWE0MzM1IiBkPSJNMTE5LjYgMTM1IDEgMjU5YTMyIDMyIDAgMCAwIDQ3IDE5LjFsMTMzLjMtNzUuOXoiLz48cGF0aCBmaWxsPSIjZmJiYzA0IiBkPSJtMjM5LjQgMTEzLjgtNTcuNy0zMy02NC45IDU3TDE4MiAyMDJsNTcuMi0zMi42YTMxLjMgMzEuMyAwIDAgMCAwLTU1LjZ6Ii8+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTEgMjMuNWEzMSAzMSAwIDAgMC0xIDguMVYyNTFhMzIgMzIgMCAwIDAgMSA4LjJsMTIyLjYtMTIxeiIvPjxwYXRoIGZpbGw9IiMzNGE4NTMiIGQ9Im0xMjAuNCAxNDEuMyA2MS4zLTYwLjVMNDguNiA0LjVBMzMgMzMgMCAwIDAgMzIgMEMxNy42IDAgNSA5LjUgMSAyMy40eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjIuMDIgMTMuMy0zLjkyIDIuMjItMy41Mi0zLjUgMy41NS0zLjUyIDMuODkgMi4yYTEuNDkgMS40OSAwIDAgMSAwIDIuNk0xLjM0LjkyYTIgMiAwIDAgMC0uMTIuNTd2MjEuMDJxMCAuMzMuMTMuNkwxMi41IDEyLjAyek0xMy41NCAxMWwzLjI2LTMuMjRMMy40NS4yQTEuNSAxLjUgMCAwIDAgMi41LjAyem0wIDIuMDdMMi41NCAyNHEuNDYuMDUuOTEtLjE4bDEzLjMyLTcuNTR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GoogleplayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Play, brand colour #414141. */
export function GoogleplayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Play", style, ...props }: GoogleplayLogoProps) {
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

export default GoogleplayLogo;
