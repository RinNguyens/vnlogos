// Adobe Premiere logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIFByZW1pZXJlPC90aXRsZT48cGF0aCBmaWxsPSIjMDAwMDViIiBkPSJNNDUuMyAwaDE2NS40YzI1IDAgNDUuMyAyMC4zIDQ1LjMgNDUuM3YxNTljMCAyNS0yMC4zIDQ1LjMtNDUuMyA0NS4zSDQ1LjNjLTI1IDAtNDUuMy0yMC4zLTQ1LjMtNDUuM3YtMTU5QzAgMjAuMyAyMC4zIDAgNDUuMyAwIi8+PHBhdGggZmlsbD0iIzk5ZiIgZD0iTTYwLjggMTc1VjY1LjNxMC0xLjIgMS0xLjJoNS42bC40LS4xaDNsMy0uMkg3OWwzLS4xIDIuMi0uMWgxLjFsNi41LS4xSDk1cTEzLjEgMCAyMiAzLjNhMzggMzggMCAwIDEgMTQuMyA4LjcgMzQgMzQgMCAwIDEgNy44IDEyLjJxMi40IDYuNyAyLjQgMTMuOCAwIDEzLjgtNi40IDIyLjhhMzcgMzcgMCAwIDEtMTcuMSAxMyA2OCA2OCAwIDAgMS0yMy4yIDMuNkg4OWwtLjQtLjFoLTEuN2wtMS0uMUg4NHYzNC4ycS4xIDEuMy0xLjEgMS41SDYycS0xLjMgMC0xLjMtMS40TTg0IDg0Ljd2MzUuOGwxLjIuMSAzIC4xaDUuNnE2LjIgMCAxMi4yLTEuOSA1LjItMS42IDguOC01LjYgMy4zLTQgMy4zLTExYTE4IDE4IDAgMCAwLTIuNS05LjUgMTYgMTYgMCAwIDAtNy02aC0uNHEtNi0yLjQtMTIuNi0yLjJIODUuNWwtLjUuMWgtLjh6bTcyLjMgNi4ySDE3NXExLjYgMCAyLjIgMS41di4ycS42IDEuMi43IDIuN2wuNiAzLjN2MWwuMiAyLjhhNDAgNDAgMCAwIDEgMTAuOC04LjhsLjYtLjRhMzMgMzMgMCAwIDEgMTYuMi00LjFxMS4yIDAgMS41IDEuMXYyMS4zcTAgMS4yLTEuNyAxLjEtNS41LS4xLTEwLjggMWwtLjcuMXEtNC43IDEtOSAyLjktMy4yIDEuNC01LjQgNHY1NC4zcTAgMS42LTEuNCAxLjVoLTIxcS0xLjQuMS0xLjctMS4zdi01OS41bC0uMi04di0ybC0uMS00LjJ2LTJxLS4xLTMuNy0uNS03LjNhMSAxIDAgMCAxIC44LTEuMnEwLS4xLjIgMCIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIFByZW1pZXJlPC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNNDUuMyAwaDE2NS40YzI1IDAgNDUuMyAyMC4zIDQ1LjMgNDUuM3YxNTljMCAyNS0yMC4zIDQ1LjMtNDUuMyA0NS4zSDQ1LjNjLTI1IDAtNDUuMy0yMC4zLTQ1LjMtNDUuM3YtMTU5QzAgMjAuMyAyMC4zIDAgNDUuMyAwIi8+PHBhdGggZmlsbD0iIzk5ZiIgZD0iTTYwLjggMTc1VjY1LjNxMC0xLjIgMS0xLjJoNS42bC40LS4xaDNsMy0uMkg3OWwzLS4xIDIuMi0uMWgxLjFsNi41LS4xSDk1cTEzLjEgMCAyMiAzLjNhMzggMzggMCAwIDEgMTQuMyA4LjcgMzQgMzQgMCAwIDEgNy44IDEyLjJxMi40IDYuNyAyLjQgMTMuOCAwIDEzLjgtNi40IDIyLjhhMzcgMzcgMCAwIDEtMTcuMSAxMyA2OCA2OCAwIDAgMS0yMy4yIDMuNkg4OWwtLjQtLjFoLTEuN2wtMS0uMUg4NHYzNC4ycS4xIDEuMy0xLjEgMS41SDYycS0xLjMgMC0xLjMtMS40TTg0IDg0Ljd2MzUuOGwxLjIuMSAzIC4xaDUuNnE2LjIgMCAxMi4yLTEuOSA1LjItMS42IDguOC01LjYgMy4zLTQgMy4zLTExYTE4IDE4IDAgMCAwLTIuNS05LjUgMTYgMTYgMCAwIDAtNy02aC0uNHEtNi0yLjQtMTIuNi0yLjJIODUuNWwtLjUuMWgtLjh6bTcyLjMgNi4ySDE3NXExLjYgMCAyLjIgMS41di4ycS42IDEuMi43IDIuN2wuNiAzLjN2MWwuMiAyLjhhNDAgNDAgMCAwIDEgMTAuOC04LjhsLjYtLjRhMzMgMzMgMCAwIDEgMTYuMi00LjFxMS4yIDAgMS41IDEuMXYyMS4zcTAgMS4yLTEuNyAxLjEtNS41LS4xLTEwLjggMWwtLjcuMXEtNC43IDEtOSAyLjktMy4yIDEuNC01LjQgNHY1NC4zcTAgMS42LTEuNCAxLjVoLTIxcS0xLjQuMS0xLjctMS4zdi01OS41bC0uMi04di0ybC0uMS00LjJ2LTJxLS4xLTMuNy0uNS03LjNhMSAxIDAgMCAxIC44LTEuMnEwLS4xLjIgMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUwIj48ZGVmcz48bWFzayBpZD0iYWRvYmUtcHJlbWllcmUtbW9uby1jdXQiIHdpZHRoPSIyNTYiIGhlaWdodD0iMjUwIiB4PSIwIiB5PSIwIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48ZyBmaWxsPSIjZmZmIj48dGl0bGU+QWRvYmUgUHJlbWllcmU8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NS4zIDBoMTY1LjRjMjUgMCA0NS4zIDIwLjMgNDUuMyA0NS4zdjE1OWMwIDI1LTIwLjMgNDUuMy00NS4zIDQ1LjNINDUuM2MtMjUgMC00NS4zLTIwLjMtNDUuMy00NS4zdi0xNTlDMCAyMC4zIDIwLjMgMCA0NS4zIDAiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNNjAuOCAxNzVWNjUuM3EwLTEuMiAxLTEuMmg1LjZsLjQtLjFoM2wzLS4ySDc5bDMtLjEgMi4yLS4xaDEuMWw2LjUtLjFIOTVxMTMuMSAwIDIyIDMuM2EzOCAzOCAwIDAgMSAxNC4zIDguNyAzNCAzNCAwIDAgMSA3LjggMTIuMnEyLjQgNi43IDIuNCAxMy44IDAgMTMuOC02LjQgMjIuOGEzNyAzNyAwIDAgMS0xNy4xIDEzIDY4IDY4IDAgMCAxLTIzLjIgMy42SDg5bC0uNC0uMWgtMS43bC0xLS4xSDg0djM0LjJxLjEgMS4zLTEuMSAxLjVINjJxLTEuMyAwLTEuMy0xLjRNODQgODQuN3YzNS44bDEuMi4xIDMgLjFoNS42cTYuMiAwIDEyLjItMS45IDUuMi0xLjYgOC44LTUuNiAzLjMtNCAzLjMtMTFhMTggMTggMCAwIDAtMi41LTkuNSAxNiAxNiAwIDAgMC03LTZoLS40cS02LTIuNC0xMi42LTIuMkg4NS41bC0uNS4xaC0uOHptNzIuMyA2LjJIMTc1cTEuNiAwIDIuMiAxLjV2LjJxLjYgMS4yLjcgMi43bC42IDMuM3YxbC4yIDIuOGE0MCA0MCAwIDAgMSAxMC44LTguOGwuNi0uNGEzMyAzMyAwIDAgMSAxNi4yLTQuMXExLjIgMCAxLjUgMS4xdjIxLjNxMCAxLjItMS43IDEuMS01LjUtLjEtMTAuOCAxbC0uNy4xcS00LjcgMS05IDIuOS0zLjIgMS40LTUuNCA0djU0LjNxMCAxLjYtMS40IDEuNWgtMjFxLTEuNC4xLTEuNy0xLjN2LTU5LjVsLS4yLTh2LTJsLS4xLTQuMnYtMnEtLjEtMy43LS41LTcuM2ExIDEgMCAwIDEgLjgtMS4ycTAtLjEuMiAwIi8+PC9nPjwvbWFzaz48L2RlZnM+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI1NnYyNTBIMHoiIG1hc2s9InVybCgjYWRvYmUtcHJlbWllcmUtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AdobePremiereLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Adobe Premiere, brand colour #9999FF. */
export function AdobePremiereLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Adobe Premiere", style, ...props }: AdobePremiereLogoProps) {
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

export default AdobePremiereLogo;
