// StopLight logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI1MC40IDEyOGExMjIuNCAxMjIuNCAwIDEgMS0yNDQuOCAwIDEyMi40IDEyMi40IDAgMCAxIDI0NC44IDAiLz48cGF0aCBmaWxsPSIjMzg4MGYwIiBkPSJNMTI3LjggNTMuNWE0LjUgNC41IDAgMCAxIDQuNSA0LjYgNC41IDQuNSAwIDAgMS00LjUgNC41IDQuNSA0LjUgMCAwIDEtNC42LTQuNSA0LjUgNC41IDAgMCAxIDQuNi00LjZtNDkuOCAyMC42SDEzM3YtNC44YTEyLjMgMTIuMyAwIDEgMC0xMC41IDBWNzRINzcuOGE0LjUgNC41IDAgMCAwLTQuNSA0LjV2NjcuOGE0LjUgNC41IDAgMCAwIDQuNSA0LjRIMTU4VjE5MEg5N3YtMTAuOGE0LjUgNC41IDAgMSAwLTkgMHYxNS4zYTQuNSA0LjUgMCAwIDAgNC42IDQuNUgxMDl2NS44cS4xIDEgMS4xIDEuMWgxMS41cTEtLjEgMS0xdi02aDEwdjZxMCAuOSAxIDFoMTEuNXExLS4xIDEuMS0xdi02aDE2LjNhNC41IDQuNSAwIDAgMCA0LjQtNC40di00OC4yYTQuNSA0LjUgMCAwIDAtNC40LTQuNUg4Mi4yVjgzaDkxdjQ0YTQuNSA0LjUgMCAxIDAgOC45IDBWNzguNmE0LjUgNC41IDAgMCAwLTQuNS00LjVtLTc2LjEgMjcuNXEtMSAuMS0xLjEgMS4xdjkuMnEuMSAxIDEgMS4xSDExN3ExLS4xIDEuMi0xLjF2LTkuMnEtLjEtMS0xLjItMXptMzYuOSAwcS0xIC4xLTEuMSAxLjF2OS4ycS4xIDEgMSAxLjFIMTU0cTEuMS0uMSAxLjItMS4xdi05LjJxMC0xLTEuMi0xeiIvPjxwYXRoIGZpbGw9IiMzODgwZjAiIGQ9Ik0xMjggMTEuMkM2My42IDExLjIgMTEuMiA2My42IDExLjIgMTI4UzYzLjYgMjQ0LjggMTI4IDI0NC44IDI0NC44IDE5Mi40IDI0NC44IDEyOCAxOTIuNCAxMS4yIDEyOCAxMS4ybTAgMjQ0LjhjLTM0LjIgMC02Ni4zLTEzLjMtOTAuNS0zNy41UzAgMTYyLjIgMCAxMjhzMTMuMy02Ni4zIDM3LjUtOTAuNVM5My44IDAgMTI4IDBzNjYuMyAxMy4zIDkwLjUgMzcuNVMyNTYgOTMuOCAyNTYgMTI4cy0xMy4zIDY2LjMtMzcuNSA5MC41UzE2Mi4yIDI1NiAxMjggMjU2Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bWFzayBpZD0ic3RvcGxpZ2h0LW1vbm8tY3V0IiB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI1NiIgeD0iMCIgeT0iMCIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTI1MC40IDEyOGExMjIuNCAxMjIuNCAwIDEgMS0yNDQuOCAwIDEyMi40IDEyMi40IDAgMCAxIDI0NC44IDAiLz48cGF0aCBkPSJNMTI3LjggNTMuNWE0LjUgNC41IDAgMCAxIDQuNSA0LjYgNC41IDQuNSAwIDAgMS00LjUgNC41IDQuNSA0LjUgMCAwIDEtNC42LTQuNSA0LjUgNC41IDAgMCAxIDQuNi00LjZtNDkuOCAyMC42SDEzM3YtNC44YTEyLjMgMTIuMyAwIDEgMC0xMC41IDBWNzRINzcuOGE0LjUgNC41IDAgMCAwLTQuNSA0LjV2NjcuOGE0LjUgNC41IDAgMCAwIDQuNSA0LjRIMTU4VjE5MEg5N3YtMTAuOGE0LjUgNC41IDAgMSAwLTkgMHYxNS4zYTQuNSA0LjUgMCAwIDAgNC42IDQuNUgxMDl2NS44cS4xIDEgMS4xIDEuMWgxMS41cTEtLjEgMS0xdi02aDEwdjZxMCAuOSAxIDFoMTEuNXExLS4xIDEuMS0xdi02aDE2LjNhNC41IDQuNSAwIDAgMCA0LjQtNC40di00OC4yYTQuNSA0LjUgMCAwIDAtNC40LTQuNUg4Mi4yVjgzaDkxdjQ0YTQuNSA0LjUgMCAxIDAgOC45IDBWNzguNmE0LjUgNC41IDAgMCAwLTQuNS00LjVtLTc2LjEgMjcuNXEtMSAuMS0xLjEgMS4xdjkuMnEuMSAxIDEgMS4xSDExN3ExLS4xIDEuMi0xLjF2LTkuMnEtLjEtMS0xLjItMXptMzYuOSAwcS0xIC4xLTEuMSAxLjF2OS4ycS4xIDEgMSAxLjFIMTU0cTEuMS0uMSAxLjItMS4xdi05LjJxMC0xLTEuMi0xeiIvPjxwYXRoIGQ9Ik0xMjggMTEuMkM2My42IDExLjIgMTEuMiA2My42IDExLjIgMTI4UzYzLjYgMjQ0LjggMTI4IDI0NC44IDI0NC44IDE5Mi40IDI0NC44IDEyOCAxOTIuNCAxMS4yIDEyOCAxMS4ybTAgMjQ0LjhjLTM0LjIgMC02Ni4zLTEzLjMtOTAuNS0zNy41UzAgMTYyLjIgMCAxMjhzMTMuMy02Ni4zIDM3LjUtOTAuNVM5My44IDAgMTI4IDBzNjYuMyAxMy4zIDkwLjUgMzcuNVMyNTYgOTMuOCAyNTYgMTI4cy0xMy4zIDY2LjMtMzcuNSA5MC41UzE2Mi4yIDI1NiAxMjggMjU2Ii8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djI1NkgweiIgbWFzaz0idXJsKCNzdG9wbGlnaHQtbW9uby1jdXQpIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type StoplightLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** StopLight, brand colour #3880F0. */
export function StoplightLogo({ size = 48, variant = "icon", color = "currentColor", alt = "StopLight", style, ...props }: StoplightLogoProps) {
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

export default StoplightLogo;
