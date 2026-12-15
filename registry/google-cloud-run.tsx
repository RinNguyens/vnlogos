// Google Cloud Run logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTc1LjQgMGEyMyAyMyAwIDAgMC0xOS43IDExLjhMMyAxMDNhMjMgMjMgMCAwIDAgMCAyMi45bDUyLjYgOTJBMjQgMjQgMCAwIDAgNzUuNCAyMzBoMTA1LjJhMjQgMjQgMCAwIDAgMTkuNy0xMi4ybDUyLjYtOTEuNGEyMyAyMyAwIDAgMCAzLjEtMTEuN3EwLTYuMS0zLTExLjZsLTUyLjctOTEuNEEyMyAyMyAwIDAgMCAxODAuNiAweiIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjEiIGQ9Im0yMzYuNSAxNTUtMzYuMiA2M2EyNCAyNCAwIDAgMS0xOS43IDEyaC00MEw4MiAxNzFsMTcuMy01NS41TDgyIDU5LjMgOTkuNyA3MWwyMy44IDI0LTExLTM1LjggODMuMyA1NnoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJNODIgNTkuMyA5OS43IDcxbDE0IDQ0LjdMMTAwIDE1OWwtMTggMTIgMTcuNC01NS43ek0xMjcuNCA3OWw4LjYgMjcuOGgzM3ptNjguNCAzNi4yTDExMi40IDE3MWwxNy40LTU1LjgtMTcuNC01NnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PHBhdGggZmlsbD0iIzQyODVmNCIgZD0iTTc1LjQgMGEyMyAyMyAwIDAgMC0xOS43IDExLjhMMyAxMDNhMjMgMjMgMCAwIDAgMCAyMi45bDUyLjYgOTJBMjQgMjQgMCAwIDAgNzUuNCAyMzBoMTA1LjJhMjQgMjQgMCAwIDAgMTkuNy0xMi4ybDUyLjYtOTEuNGEyMyAyMyAwIDAgMCAzLjEtMTEuN3EwLTYuMS0zLTExLjZsLTUyLjctOTEuNEEyMyAyMyAwIDAgMCAxODAuNiAweiIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjEiIGQ9Im0yMzYuNSAxNTUtMzYuMiA2M2EyNCAyNCAwIDAgMS0xOS43IDEyaC00MEw4MiAxNzFsMTcuMy01NS41TDgyIDU5LjMgOTkuNyA3MWwyMy44IDI0LTExLTM1LjggODMuMyA1NnoiLz48cGF0aCBmaWxsPSIjMGEwYTBhIiBkPSJNODIgNTkuMyA5OS43IDcxbDE0IDQ0LjdMMTAwIDE1OWwtMTggMTIgMTcuNC01NS43ek0xMjcuNCA3OWw4LjYgMjcuOGgzM3ptNjguNCAzNi4yTDExMi40IDE3MWwxNy40LTU1LjgtMTcuNC01NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjMxIj48ZGVmcz48bWFzayBpZD0iZ29vZ2xlLWNsb3VkLXJ1bi1tb25vLWN1dCIgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyMzEiIHg9IjAiIHk9IjAiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik03NS40IDBhMjMgMjMgMCAwIDAtMTkuNyAxMS44TDMgMTAzYTIzIDIzIDAgMCAwIDAgMjIuOWw1Mi42IDkyQTI0IDI0IDAgMCAwIDc1LjQgMjMwaDEwNS4yYTI0IDI0IDAgMCAwIDE5LjctMTIuMmw1Mi42LTkxLjRhMjMgMjMgMCAwIDAgMy4xLTExLjdxMC02LjEtMy0xMS42bC01Mi43LTkxLjRBMjMgMjMgMCAwIDAgMTgwLjYgMHoiLz48cGF0aCBmaWxsLW9wYWNpdHk9Ii4xIiBkPSJtMjM2LjUgMTU1LTM2LjIgNjNhMjQgMjQgMCAwIDEtMTkuNyAxMmgtNDBMODIgMTcxbDE3LjMtNTUuNUw4MiA1OS4zIDk5LjcgNzFsMjMuOCAyNC0xMS0zNS44IDgzLjMgNTZ6Ii8+PHBhdGggZD0iTTgyIDU5LjMgOTkuNyA3MWwxNCA0NC43TDEwMCAxNTlsLTE4IDEyIDE3LjQtNTUuN3pNMTI3LjQgNzlsOC42IDI3LjhoMzN6bTY4LjQgMzYuMkwxMTIuNCAxNzFsMTcuNC01NS44LTE3LjQtNTZ6Ii8+PC9tYXNrPjwvZGVmcz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0wIDBoMjU2djIzMUgweiIgbWFzaz0idXJsKCNnb29nbGUtY2xvdWQtcnVuLW1vbm8tY3V0KSIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GoogleCloudRunLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Cloud Run, brand colour #4285F4. */
export function GoogleCloudRunLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Cloud Run", style, ...props }: GoogleCloudRunLogoProps) {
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

export default GoogleCloudRunLogo;
