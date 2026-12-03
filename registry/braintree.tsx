// Braintree logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguMjc2IDIwLjQ4Mmg0LjcxN2MzLjY0MSAwIDUuNDYyLTEuMiA1LjQ2Mi0zLjUxNyAwLTIuMjc1LTEuOTQ1LTMuNTE3LTUuNzUyLTMuNTE3SDguMjc2Wm0wLTE2Ljk2NXY2LjUzOGg0LjEzOGMzLjEwMyAwIDQuNzE3LTEuMTU5IDQuNzE3LTMuMjY5IDAtMi4xNTItMS42NTUtMy4yNjktNC43NTktMy4yNjl6TTEuNjk2IDI0di0zLjUxOEg0LjQ3VjMuNTE3SDEuNjk3VjBoMTEuMDg5YzUuMDkgMCA4LjE5MyAyLjM1OCA4LjE5MyA2LjQ1NSAwIDIuNjktMS41NzIgNC4zNDUtMy41NTggNS4xMzEgMi44NTUuNzg3IDQuODgyIDIuODE0IDQuODgyIDUuNTg2IDAgNC4zODYtMy4zOTMgNi44MjgtOC45MzggNi44MjhIMS42OTciLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguMjc2IDIwLjQ4Mmg0LjcxN2MzLjY0MSAwIDUuNDYyLTEuMiA1LjQ2Mi0zLjUxNyAwLTIuMjc1LTEuOTQ1LTMuNTE3LTUuNzUyLTMuNTE3SDguMjc2Wm0wLTE2Ljk2NXY2LjUzOGg0LjEzOGMzLjEwMyAwIDQuNzE3LTEuMTU5IDQuNzE3LTMuMjY5IDAtMi4xNTItMS42NTUtMy4yNjktNC43NTktMy4yNjl6TTEuNjk2IDI0di0zLjUxOEg0LjQ3VjMuNTE3SDEuNjk3VjBoMTEuMDg5YzUuMDkgMCA4LjE5MyAyLjM1OCA4LjE5MyA2LjQ1NSAwIDIuNjktMS41NzIgNC4zNDUtMy41NTggNS4xMzEgMi44NTUuNzg3IDQuODgyIDIuODE0IDQuODgyIDUuNTg2IDAgNC4zODYtMy4zOTMgNi44MjgtOC45MzggNi44MjhIMS42OTciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4yNzYgMjAuNDgyaDQuNzE3YzMuNjQxIDAgNS40NjItMS4yIDUuNDYyLTMuNTE3IDAtMi4yNzUtMS45NDUtMy41MTctNS43NTItMy41MTdIOC4yNzZabTAtMTYuOTY1djYuNTM4aDQuMTM4YzMuMTAzIDAgNC43MTctMS4xNTkgNC43MTctMy4yNjkgMC0yLjE1Mi0xLjY1NS0zLjI2OS00Ljc1OS0zLjI2OXpNMS42OTYgMjR2LTMuNTE4SDQuNDdWMy41MTdIMS42OTdWMGgxMS4wODljNS4wOSAwIDguMTkzIDIuMzU4IDguMTkzIDYuNDU1IDAgMi42OS0xLjU3MiA0LjM0NS0zLjU1OCA1LjEzMSAyLjg1NS43ODcgNC44ODIgMi44MTQgNC44ODIgNS41ODYgMCA0LjM4Ni0zLjM5MyA2LjgyOC04LjkzOCA2LjgyOEgxLjY5NyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BraintreeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Braintree, brand colour #000000. */
export function BraintreeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Braintree", style, ...props }: BraintreeLogoProps) {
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

export default BraintreeLogo;
