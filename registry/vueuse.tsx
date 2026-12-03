// VueUse logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NyI+PHRpdGxlPnZ1ZXVzZTwvdGl0bGU+PHBhdGggZmlsbD0iIzM1NDk1ZSIgZD0iTTIwMi45NjggMHYxNDguMTQ2YzAgNDEuNDA1LTMzLjU2MyA3NC45NjctNzQuOTY4IDc0Ljk2N3MtNzQuOTY4LTMzLjU2Mi03NC45NjgtNzQuOTY3VjBoNTMuMDM2djE0OC4xNDZhMjEuOTMyIDIxLjkzMiAwIDEgMCA0My44NjQgMFYweiIvPjxwYXRoIGZpbGw9IiM0MWI4ODMiIGQ9Ik0yNTYgMHYxNDguMTQ2YzAgNzAuNjk0LTU3LjMwNiAxMjguMDE5LTEyOCAxMjguMDE5UzAgMjE4Ljg0IDAgMTQ4LjE0NVYwaDUzLjAzMnYxNDguMTQ2YzAgNDEuNDA1IDMzLjU2NiA3NC45NjcgNzQuOTY4IDc0Ljk2N3M3NC45NjgtMzMuNTYyIDc0Ljk2OC03NC45NjdWMHoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NyI+PHRpdGxlPnZ1ZXVzZTwvdGl0bGU+PHBhdGggZmlsbD0iIzQ2NjA3YiIgZD0iTTIwMi45NjggMHYxNDguMTQ2YzAgNDEuNDA1LTMzLjU2MyA3NC45NjctNzQuOTY4IDc0Ljk2N3MtNzQuOTY4LTMzLjU2Mi03NC45NjgtNzQuOTY3VjBoNTMuMDM2djE0OC4xNDZhMjEuOTMyIDIxLjkzMiAwIDEgMCA0My44NjQgMFYweiIvPjxwYXRoIGZpbGw9IiM0MWI4ODMiIGQ9Ik0yNTYgMHYxNDguMTQ2YzAgNzAuNjk0LTU3LjMwNiAxMjguMDE5LTEyOCAxMjguMDE5UzAgMjE4Ljg0IDAgMTQ4LjE0NVYwaDUzLjAzMnYxNDguMTQ2YzAgNDEuNDA1IDMzLjU2NiA3NC45NjcgNzQuOTY4IDc0Ljk2N3M3NC45NjgtMzMuNTYyIDc0Ljk2OC03NC45NjdWMHoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjg3Ni4wMDF2MTIuODczQy44NzYgMTkuMDE4IDUuODU2IDI0IDEyIDI0czExLjEyNC00Ljk4MiAxMS4xMjQtMTEuMTI2VjBoLTkuMjE4djEyLjg3NGMwIDIuNTQzLTMuODEyIDIuNTQzLTMuODEyIDBWMFptNC42MDkgMS4wMDFoMy42MDh2MTEuODcyQzkuMDg5IDE0LjU1NSAxMC4zNTQgMTUuNzkgMTIgMTUuNzlzMi45MTEtMS4yMzYgMi45MDctMi45MTZWMS4wMDJoMy42MDh2MTEuODcyYTYuNTE1IDYuNTE1IDAgMCAxLTEzLjAzIDB6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type VueuseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** VueUse, brand colour #41B883. */
export function VueuseLogo({ size = 48, variant = "icon", color = "currentColor", alt = "VueUse", style, ...props }: VueuseLogoProps) {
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

export default VueuseLogo;
