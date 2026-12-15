// OpenSearch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk9wZW5TZWFyY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDVlYjgiIGQ9Ik0yNDcgOTRhOSA5IDAgMCAwLTkuMSA5YzAgNzQuNS02MC40IDEzNC45LTEzNC45IDEzNC45YTkgOSAwIDEgMCAwIDE4LjEgMTUzIDE1MyAwIDAgMCAxNTMtMTUzIDkgOSAwIDAgMC05LTkiLz48cGF0aCBmaWxsPSIjMDAzYjVjIiBkPSJNMTkyLjMgMTUyYTk4IDk4IDAgMCAwIDE1LjUtNTkuNmMtMy40LTU1LTUzLjItOTYuNi0xMDAuMS05MkEzOS4zIDM5LjMgMCAwIDAgNzIgNDMuOGMuNyAxMS43IDYuNCAxOC42IDE1LjcgMjMuOSA4LjggNSAyMC4yIDguMiAzMyAxMS44IDE1LjYgNC40IDMzLjYgOS4zIDQ3LjUgMTkuNSAxNi41IDEyLjIgMjcuOSAyNi40IDI0IDUyLjkiLz48cGF0aCBmaWxsPSIjMDA1ZWI4IiBkPSJNMTUuNyA1NkE5OCA5OCAwIDAgMCAuMiAxMTUuNmMzLjQgNTUgNTMuMiA5Ni42IDEwMC4xIDkyYTM5LjMgMzkuMyAwIDAgMCAzNS42LTQzLjVjLS43LTExLjctNi40LTE4LjYtMTUuNy0yMy45LTguOC01LTIwLjItOC4yLTMzLTExLjgtMTUuNi00LjQtMzMuNi05LjMtNDcuNS0xOS41LTE2LjYtMTIuMi0yNy45LTI2LjQtMjQtNTIuOSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPk9wZW5TZWFyY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMDVlYjgiIGQ9Ik0yNDcgOTRhOSA5IDAgMCAwLTkuMSA5YzAgNzQuNS02MC40IDEzNC45LTEzNC45IDEzNC45YTkgOSAwIDEgMCAwIDE4LjEgMTUzIDE1MyAwIDAgMCAxNTMtMTUzIDkgOSAwIDAgMC05LTkiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTkyLjMgMTUyYTk4IDk4IDAgMCAwIDE1LjUtNTkuNmMtMy40LTU1LTUzLjItOTYuNi0xMDAuMS05MkEzOS4zIDM5LjMgMCAwIDAgNzIgNDMuOGMuNyAxMS43IDYuNCAxOC42IDE1LjcgMjMuOSA4LjggNSAyMC4yIDguMiAzMyAxMS44IDE1LjYgNC40IDMzLjYgOS4zIDQ3LjUgMTkuNSAxNi41IDEyLjIgMjcuOSAyNi40IDI0IDUyLjkiLz48cGF0aCBmaWxsPSIjMDA1ZWI4IiBkPSJNMTUuNyA1NkE5OCA5OCAwIDAgMCAuMiAxMTUuNmMzLjQgNTUgNTMuMiA5Ni42IDEwMC4xIDkyYTM5LjMgMzkuMyAwIDAgMCAzNS42LTQzLjVjLS43LTExLjctNi40LTE4LjYtMTUuNy0yMy45LTguOC01LTIwLjItOC4yLTMzLTExLjgtMTUuNi00LjQtMzMuNi05LjMtNDcuNS0xOS41LTE2LjYtMTIuMi0yNy45LTI2LjQtMjQtNTIuOSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuMTUgOC44MWEuODUuODUgMCAwIDAtLjg1Ljg1YzAgNi45OC01LjY2IDEyLjY0LTEyLjY0IDEyLjY0YS44NS44NSAwIDAgMCAwIDEuN0MxNy41OCAyNCAyNCAxNy41OCAyNCA5LjY2YS44NS44NSAwIDAgMC0uODUtLjg1bS01LjEyIDUuNDRhOSA5IDAgMCAwIDEuNDUtNS41OUMxOS4xNiAzLjUxIDE0LjUtLjM5IDEwLjEuMDNhMy43IDMuNyAwIDAgMC0zLjM0IDQuMDljLjA3IDEuMS42IDEuNzQgMS40NyAyLjIzLjgzLjQ4IDEuOS43NyAzLjEgMS4xMSAxLjQ2LjQxIDMuMTUuODcgNC40NCAxLjgzIDEuNTYgMS4xNSAyLjYyIDIuNDggMi4yNiA0Ljk2bS0xNi41Ni05YTkgOSAwIDAgMC0xLjQ1IDUuNTljLjMyIDUuMTUgNC45OCA5LjA1IDkuMzkgOC42M2EzLjcgMy43IDAgMCAwIDMuMzMtNC4wOWMtLjA3LTEuMS0uNi0xLjc0LTEuNDctMi4yMy0uODMtLjQ3LTEuOS0uNzctMy4xLTEuMTEtMS40Ni0uNDEtMy4xNS0uODctNC40NC0xLjgzQzIuMTcgOS4wNiAxLjEgNy43MyAxLjQ3IDUuMjUiLz48L3N2Zz4K\") center / contain no-repeat";

export type OpensearchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OpenSearch, brand colour #005EB8. */
export function OpensearchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OpenSearch", style, ...props }: OpensearchLogoProps) {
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

export default OpensearchLogo;
