// Adobe Lightroom logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIExpZ2h0cm9vbTwvdGl0bGU+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNDkuNiIgZmlsbD0iIzAwMWUzNiIgcng9IjQyLjUiLz48cGF0aCBmaWxsPSIjMzFhOGZmIiBkPSJNMTM0LjQ0MyAxNzYuNDA5SDY2Ljc4cS0xLjcxOSAwLTEuNzE3LTEuODlWNjUuNDdhMS4zNjYgMS4zNjYgMCAwIDEgMS41NDUtMS41NDZIODcuNTZhMS4wNjQgMS4wNjQgMCAwIDEgMS4yMDIgMS4yMDN2ODkuNjQ1aDQ5LjI4N3ExLjU0NSAwIDEuMjAzIDEuNTQ1bC0zLjA5MiAxOC41NDdhMS42NCAxLjY0IDAgMCAxLS42ODcgMS4yODggMi4zIDIuMyAwIDAgMS0xLjAzLjI1OG0xNy04NS4zNTJoMTguNzE5YzEuMDQ0LjAxIDEuOTU2LjcxIDIuMjMyIDEuNzE4YTguMyA4LjMgMCAwIDEgLjg2IDIuNDA0cS4zNTggMS42NTkuNTE0IDMuMzQ5LjE3IDEuODAzLjE3MiAzLjg2NGE0MC4xIDQwLjEgMCAwIDEgMTEuNDItOS4xODggMzIuMTUgMzIuMTUgMCAwIDEgMTUuODg2LTMuODY0IDEuMzY2IDEuMzY2IDAgMCAxIDEuNTQ1IDEuNTQ2djIwLjc4cTAgMS4yMDMtMS43MTcgMS4yMDJhNDMuMzYgNDMuMzYgMCAwIDAtMjAuMTc5IDMuNjA2IDE4LjIgMTguMiAwIDAgMC01Ljc1MyAzLjk1djU0LjQ0cTAgMS41NDUtMS4zNzQgMS41NDVoLTIwLjc4YTEuNTE3IDEuNTE3IDAgMCAxLTEuNzE3LTEuNzE3di01OS4wNzdxMC0yLjE1Ny0uMDI4LTQuNDU3bC0uMDM1LTIuMzM0cS0uMDEtLjU5My0uMDIzLTEuMTk0YTQxOCA0MTggMCAwIDAtLjE3OC02LjI2M2wtLjA4LTIuMDY2YTU0LjUgNTQuNSAwIDAgMC0uNjg2LTcuMDQxLjk4Ny45ODcgMCAwIDEgMS4wNzUtMS4yMjd6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MCI+PHRpdGxlPkFkb2JlIExpZ2h0cm9vbTwvdGl0bGU+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNDkuNiIgZmlsbD0iI2ZmZmZmZiIgcng9IjQyLjUiLz48cGF0aCBmaWxsPSIjMzFhOGZmIiBkPSJNMTM0LjQ0MyAxNzYuNDA5SDY2Ljc4cS0xLjcxOSAwLTEuNzE3LTEuODlWNjUuNDdhMS4zNjYgMS4zNjYgMCAwIDEgMS41NDUtMS41NDZIODcuNTZhMS4wNjQgMS4wNjQgMCAwIDEgMS4yMDIgMS4yMDN2ODkuNjQ1aDQ5LjI4N3ExLjU0NSAwIDEuMjAzIDEuNTQ1bC0zLjA5MiAxOC41NDdhMS42NCAxLjY0IDAgMCAxLS42ODcgMS4yODggMi4zIDIuMyAwIDAgMS0xLjAzLjI1OG0xNy04NS4zNTJoMTguNzE5YzEuMDQ0LjAxIDEuOTU2LjcxIDIuMjMyIDEuNzE4YTguMyA4LjMgMCAwIDEgLjg2IDIuNDA0cS4zNTggMS42NTkuNTE0IDMuMzQ5LjE3IDEuODAzLjE3MiAzLjg2NGE0MC4xIDQwLjEgMCAwIDEgMTEuNDItOS4xODggMzIuMTUgMzIuMTUgMCAwIDEgMTUuODg2LTMuODY0IDEuMzY2IDEuMzY2IDAgMCAxIDEuNTQ1IDEuNTQ2djIwLjc4cTAgMS4yMDMtMS43MTcgMS4yMDJhNDMuMzYgNDMuMzYgMCAwIDAtMjAuMTc5IDMuNjA2IDE4LjIgMTguMiAwIDAgMC01Ljc1MyAzLjk1djU0LjQ0cTAgMS41NDUtMS4zNzQgMS41NDVoLTIwLjc4YTEuNTE3IDEuNTE3IDAgMCAxLTEuNzE3LTEuNzE3di01OS4wNzdxMC0yLjE1Ny0uMDI4LTQuNDU3bC0uMDM1LTIuMzM0cS0uMDEtLjU5My0uMDIzLTEuMTk0YTQxOCA0MTggMCAwIDAtLjE3OC02LjI2M2wtLjA4LTIuMDY2YTU0LjUgNTQuNSAwIDAgMC0uNjg2LTcuMDQxLjk4Ny45ODcgMCAwIDEgMS4wNzUtMS4yMjd6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUwIj48ZGVmcz48bWFzayBpZD0iYWRvYmUtbGlnaHRyb29tLW1vbm8tY3V0IiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1MCI+PGcgZmlsbD0iI2ZmZiI+PHRpdGxlPkFkb2JlIExpZ2h0cm9vbTwvdGl0bGU+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNDkuNiIgZmlsbD0iI2ZmZiIgcng9IjQyLjUiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTM0LjQ0MyAxNzYuNDA5SDY2Ljc4cS0xLjcxOSAwLTEuNzE3LTEuODlWNjUuNDdhMS4zNjYgMS4zNjYgMCAwIDEgMS41NDUtMS41NDZIODcuNTZhMS4wNjQgMS4wNjQgMCAwIDEgMS4yMDIgMS4yMDN2ODkuNjQ1aDQ5LjI4N3ExLjU0NSAwIDEuMjAzIDEuNTQ1bC0zLjA5MiAxOC41NDdhMS42NCAxLjY0IDAgMCAxLS42ODcgMS4yODggMi4zIDIuMyAwIDAgMS0xLjAzLjI1OG0xNy04NS4zNTJoMTguNzE5YzEuMDQ0LjAxIDEuOTU2LjcxIDIuMjMyIDEuNzE4YTguMyA4LjMgMCAwIDEgLjg2IDIuNDA0cS4zNTggMS42NTkuNTE0IDMuMzQ5LjE3IDEuODAzLjE3MiAzLjg2NGE0MC4xIDQwLjEgMCAwIDEgMTEuNDItOS4xODggMzIuMTUgMzIuMTUgMCAwIDEgMTUuODg2LTMuODY0IDEuMzY2IDEuMzY2IDAgMCAxIDEuNTQ1IDEuNTQ2djIwLjc4cTAgMS4yMDMtMS43MTcgMS4yMDJhNDMuMzYgNDMuMzYgMCAwIDAtMjAuMTc5IDMuNjA2IDE4LjIgMTguMiAwIDAgMC01Ljc1MyAzLjk1djU0LjQ0cTAgMS41NDUtMS4zNzQgMS41NDVoLTIwLjc4YTEuNTE3IDEuNTE3IDAgMCAxLTEuNzE3LTEuNzE3di01OS4wNzdxMC0yLjE1Ny0uMDI4LTQuNDU3bC0uMDM1LTIuMzM0cS0uMDEtLjU5My0uMDIzLTEuMTk0YTQxOCA0MTggMCAwIDAtLjE3OC02LjI2M2wtLjA4LTIuMDY2YTU0LjUgNTQuNSAwIDAgMC0uNjg2LTcuMDQxLjk4Ny45ODcgMCAwIDEgMS4wNzUtMS4yMjd6Ii8+PC9nPjwvbWFzaz48L2RlZnM+PHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTAiIGZpbGw9ImN1cnJlbnRDb2xvciIgbWFzaz0idXJsKCNhZG9iZS1saWdodHJvb20tbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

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
