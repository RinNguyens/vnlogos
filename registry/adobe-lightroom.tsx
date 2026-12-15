// Adobe Lightroom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIExpZ2h0cm9vbTwvdGl0bGU+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNDkuNiIgZmlsbD0iIzAwMWUzNiIgcng9IjQyLjUiLz48cGF0aCBmaWxsPSIjMzFhOGZmIiBkPSJNMTM0LjQgMTc2LjRINjYuOHEtMS43IDAtMS43LTEuOXYtMTA5YTEuNCAxLjQgMCAwIDEgMS41LTEuNmgyMWExIDEgMCAwIDEgMS4yIDEuMnY4OS43SDEzOHExLjYgMCAxLjMgMS41bC0zLjEgMTguNmEyIDIgMCAwIDEtLjcgMS4zem0xNy04NS4zaDE4LjdjMSAwIDIgLjcgMi4yIDEuN2wuOSAyLjQuNSAzLjMuMSAzLjlhNDAgNDAgMCAwIDEgMTEuNS05LjIgMzIgMzIgMCAwIDEgMTUuOC0zLjkgMS40IDEuNCAwIDAgMSAxLjYgMS42djIwLjhxMCAxLjItMS43IDEuMmE0MyA0MyAwIDAgMC0yMC4yIDMuNiAxOCAxOCAwIDAgMC01LjggNHY1NC40cTAgMS41LTEuMyAxLjVIMTUzYTEuNSAxLjUgMCAwIDEtMS43LTEuN3YtNjUuOWwtLjEtMS4yLS4yLTYuMnYtMi4xYTU1IDU1IDAgMCAwLS44LTcgMSAxIDAgMCAxIDEuMS0xLjN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIExpZ2h0cm9vbTwvdGl0bGU+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNDkuNiIgZmlsbD0iI2ZmZiIgcng9IjQyLjUiLz48cGF0aCBmaWxsPSIjMzFhOGZmIiBkPSJNMTM0LjQgMTc2LjRINjYuOHEtMS43IDAtMS43LTEuOXYtMTA5YTEuNCAxLjQgMCAwIDEgMS41LTEuNmgyMWExIDEgMCAwIDEgMS4yIDEuMnY4OS43SDEzOHExLjYgMCAxLjMgMS41bC0zLjEgMTguNmEyIDIgMCAwIDEtLjcgMS4zem0xNy04NS4zaDE4LjdjMSAwIDIgLjcgMi4yIDEuN2wuOSAyLjQuNSAzLjMuMSAzLjlhNDAgNDAgMCAwIDEgMTEuNS05LjIgMzIgMzIgMCAwIDEgMTUuOC0zLjkgMS40IDEuNCAwIDAgMSAxLjYgMS42djIwLjhxMCAxLjItMS43IDEuMmE0MyA0MyAwIDAgMC0yMC4yIDMuNiAxOCAxOCAwIDAgMC01LjggNHY1NC40cTAgMS41LTEuMyAxLjVIMTUzYTEuNSAxLjUgMCAwIDEtMS43LTEuN3YtNjUuOWwtLjEtMS4yLS4yLTYuMnYtMi4xYTU1IDU1IDAgMCAwLS44LTcgMSAxIDAgMCAxIDEuMS0xLjN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUwIj48ZGVmcz48bWFzayBpZD0iYWRvYmUtbGlnaHRyb29tLW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1MCIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGcgZmlsbD0iI2ZmZiI+PHRpdGxlPkFkb2JlIExpZ2h0cm9vbTwvdGl0bGU+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNDkuNiIgZmlsbD0iI2ZmZiIgcng9IjQyLjUiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTM0LjQgMTc2LjRINjYuOHEtMS43IDAtMS43LTEuOXYtMTA5YTEuNCAxLjQgMCAwIDEgMS41LTEuNmgyMWExIDEgMCAwIDEgMS4yIDEuMnY4OS43SDEzOHExLjYgMCAxLjMgMS41bC0zLjEgMTguNmEyIDIgMCAwIDEtLjcgMS4zem0xNy04NS4zaDE4LjdjMSAwIDIgLjcgMi4yIDEuN2wuOSAyLjQuNSAzLjMuMSAzLjlhNDAgNDAgMCAwIDEgMTEuNS05LjIgMzIgMzIgMCAwIDEgMTUuOC0zLjkgMS40IDEuNCAwIDAgMSAxLjYgMS42djIwLjhxMCAxLjItMS43IDEuMmE0MyA0MyAwIDAgMC0yMC4yIDMuNiAxOCAxOCAwIDAgMC01LjggNHY1NC40cTAgMS41LTEuMyAxLjVIMTUzYTEuNSAxLjUgMCAwIDEtMS43LTEuN3YtNjUuOWwtLjEtMS4yLS4yLTYuMnYtMi4xYTU1IDU1IDAgMCAwLS44LTcgMSAxIDAgMCAxIDEuMS0xLjN6Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYyNTBIMHoiIG1hc2s9InVybCgjYWRvYmUtbGlnaHRyb29tLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AdobeLightroomLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Adobe Lightroom, brand colour #31A8FF. */
export function AdobeLightroomLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Adobe Lightroom", style, ...props }: AdobeLightroomLogoProps) {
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

export default AdobeLightroomLogo;
