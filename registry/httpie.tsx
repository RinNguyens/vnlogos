// HTTPie logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNiI+PHRpdGxlPmh0dHBpZTwvdGl0bGU+PHBhdGggZD0iTTI1NiA2Ni4zQTY3LjUgNjcuNSAwIDAgMCAxODguMSAwSDY4QzMxLjQgMCAuNyAyOSAwIDY1LjZhNjcgNjcgMCAwIDAgNjYuOSA2OGg1My42YTMuOSAzLjkgMCAwIDEgMS42IDcuNWwtODIuMyAzNkE2NyA2NyAwIDAgMCAwIDIzOC43Yy4zIDM3IDMxIDY2LjMgNjggNjYuM2gyOGE2Ny41IDY3LjUgMCAwIDAgNjgtNjYuOSA2NyA2NyAwIDAgMC00MS44LTYxLjggMy45IDMuOSAwIDAgMSAwLTcuMWw5NC00MS4zQTY3IDY3IDAgMCAwIDI1NiA2Ni4zIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwNiI+PHRpdGxlPmh0dHBpZTwvdGl0bGU+PHBhdGggZD0iTTI1NiA2Ni4zQTY3LjUgNjcuNSAwIDAgMCAxODguMSAwSDY4QzMxLjQgMCAuNyAyOSAwIDY1LjZhNjcgNjcgMCAwIDAgNjYuOSA2OGg1My42YTMuOSAzLjkgMCAwIDEgMS42IDcuNWwtODIuMyAzNkE2NyA2NyAwIDAgMCAwIDIzOC43Yy4zIDM3IDMxIDY2LjMgNjggNjYuM2gyOGE2Ny41IDY3LjUgMCAwIDAgNjgtNjYuOSA2NyA2NyAwIDAgMC00MS44LTYxLjggMy45IDMuOSAwIDAgMSAwLTcuMWw5NC00MS4zQTY3IDY3IDAgMCAwIDI1NiA2Ni4zIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy4yOCAwYTUuMyA1LjMgMCAwIDAtNS4zNSA1LjE2QTUuMjYgNS4yNiAwIDAgMCA3LjIgMTAuNWg0LjIzYS4zLjMgMCAwIDEgLjEyLjU5bC02LjQ3IDIuODNhNS4zIDUuMyAwIDAgMC0zLjE0IDQuODVBNS4zIDUuMyAwIDAgMCA3LjI3IDI0SDkuNWE1LjMgNS4zIDAgMCAwIDUuMzQtNS4yNyA1LjMgNS4zIDAgMCAwLTMuMjktNC44Ni4zLjMgMCAwIDEgMC0uNTZsNy40LTMuMjVhNS4zIDUuMyAwIDAgMCAzLjEzLTQuODRBNS4zIDUuMyAwIDAgMCAxNi43MiAweiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type HttpieLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** HTTPie, brand colour #73DC8C. */
export function HttpieLogo({ size = 48, variant = "icon", color = "currentColor", alt = "HTTPie", style, ...props }: HttpieLogoProps) {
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

export default HttpieLogo;
