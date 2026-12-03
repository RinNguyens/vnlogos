// Kilo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPktpbG88L3RpdGxlPjxwYXRoIGZpbGw9IiMyMzFmMjAiIGQ9Ik0wIDB2MjU2aDI1NlYwem0yMzcuMDM3IDIzNy4wMzdIMTguOTYzVjE4Ljk2M2gyMTguMDc0em0tODAuNTkzLTUyLjk0OGgyMy43MDR2MTguOTYzSDE1MC4zNWwtMTIuODY4LTEyLjg2OHYtMjkuOGgxOC45NjN6bTQyLjY2NyAwaC0xOC45NjN2LTIzLjcwNGgtMjMuNzA0di0xOC45NjNoMjkuOGwxMi44NjcgMTIuODY4em0tODAuNTkyLTI3LjY0NEg5OS41NTZ2LTE4Ljk2M2gxOC45NjN6bS02MS42My0xOC45NjNoMTguOTYzdjQyLjY2N2g0Mi42Njd2MTguOTYzSDY5Ljc1N2wtMTIuODY4LTEyLjg2OHpNMTk5LjExIDk5LjU1NnYxOC45NjNoLTYxLjYzVjk5LjU1NmgyMS4xOTNWNzUuODUySDEzNy40OFY1Ni44ODloMjcuMjg4bDEyLjg2OCAxMi44Njh2MjkuNzk5ek03NS44NTEgNzguMjIyaDIzLjcwNWwxOC45NjMgMTguOTYzdjIxLjMzNEg5OS41NTZWOTcuMTg1SDc1Ljg1MnYyMS4zMzRINTYuODg5di02MS42M2gxOC45NjN6bTQyLjY2OCAwSDk5LjU1NlY1Ni44OWgxOC45NjN6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPktpbG88L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0wIDB2MjU2aDI1NlYwem0yMzcuMDM3IDIzNy4wMzdIMTguOTYzVjE4Ljk2M2gyMTguMDc0em0tODAuNTkzLTUyLjk0OGgyMy43MDR2MTguOTYzSDE1MC4zNWwtMTIuODY4LTEyLjg2OHYtMjkuOGgxOC45NjN6bTQyLjY2NyAwaC0xOC45NjN2LTIzLjcwNGgtMjMuNzA0di0xOC45NjNoMjkuOGwxMi44NjcgMTIuODY4em0tODAuNTkyLTI3LjY0NEg5OS41NTZ2LTE4Ljk2M2gxOC45NjN6bS02MS42My0xOC45NjNoMTguOTYzdjQyLjY2N2g0Mi42Njd2MTguOTYzSDY5Ljc1N2wtMTIuODY4LTEyLjg2OHpNMTk5LjExIDk5LjU1NnYxOC45NjNoLTYxLjYzVjk5LjU1NmgyMS4xOTNWNzUuODUySDEzNy40OFY1Ni44ODloMjcuMjg4bDEyLjg2OCAxMi44Njh2MjkuNzk5ek03NS44NTEgNzguMjIyaDIzLjcwNWwxOC45NjMgMTguOTYzdjIxLjMzNEg5OS41NTZWOTcuMTg1SDc1Ljg1MnYyMS4zMzRINTYuODg5di02MS42M2gxOC45NjN6bTQyLjY2OCAwSDk5LjU1NlY1Ni44OWgxOC45NjN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPktpbG88L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTAgMHYyNTZoMjU2VjB6bTIzNy4wMzcgMjM3LjAzN0gxOC45NjNWMTguOTYzaDIxOC4wNzR6bS04MC41OTMtNTIuOTQ4aDIzLjcwNHYxOC45NjNIMTUwLjM1bC0xMi44NjgtMTIuODY4di0yOS44aDE4Ljk2M3ptNDIuNjY3IDBoLTE4Ljk2M3YtMjMuNzA0aC0yMy43MDR2LTE4Ljk2M2gyOS44bDEyLjg2NyAxMi44Njh6bS04MC41OTItMjcuNjQ0SDk5LjU1NnYtMTguOTYzaDE4Ljk2M3ptLTYxLjYzLTE4Ljk2M2gxOC45NjN2NDIuNjY3aDQyLjY2N3YxOC45NjNINjkuNzU3bC0xMi44NjgtMTIuODY4ek0xOTkuMTEgOTkuNTU2djE4Ljk2M2gtNjEuNjNWOTkuNTU2aDIxLjE5M1Y3NS44NTJIMTM3LjQ4VjU2Ljg4OWgyNy4yODhsMTIuODY4IDEyLjg2OHYyOS43OTl6TTc1Ljg1MSA3OC4yMjJoMjMuNzA1bDE4Ljk2MyAxOC45NjN2MjEuMzM0SDk5LjU1NlY5Ny4xODVINzUuODUydjIxLjMzNEg1Ni44ODl2LTYxLjYzaDE4Ljk2M3ptNDIuNjY4IDBIOTkuNTU2VjU2Ljg5aDE4Ljk2M3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type KiloLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Kilo. */
export function KiloLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Kilo", style, ...props }: KiloLogoProps) {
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

export default KiloLogo;
