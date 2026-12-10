// Elasticsearch logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHRpdGxlPkVsYXN0aWNzZWFyY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiMzNDM3NDEiIGQ9Ik0wIDE0My44MmMwIDEyLjQ0IDEuNzQ0IDI0LjQ0MSA0LjcxIDM1Ljk1NmgxNzUuMDY3YzE5Ljg1NiAwIDM1Ljk1NS0xNi4xIDM1Ljk1NS0zNS45NTYgMC0xOS44NjUtMTYuMS0zNS45NTUtMzUuOTU1LTM1Ljk1NUg0LjcxQzEuNzQ0IDExOS4zNzEgMCAxMzEuMzggMCAxNDMuODIiLz48cGF0aCBmaWxsPSIjZmVjNTE0IiBkPSJNMjQyLjAxMyA2OC44NjNjNS4wMjUtNC42MjkgOS43LTkuNiAxMy45ODctMTQuOTNDMjI5LjYzNiAyMS4wNzkgMTg5LjIxMyAwIDE0My44MiAwIDg3IDAgMzguMTAxIDMzLjA1MiAxNC43NzUgODAuOWgxOTYuNTU5YzExLjM4IDAgMjIuMzE5LTQuMzI0IDMwLjY3OC0xMi4wMzciLz48cGF0aCBmaWxsPSIjMDBiZmIzIiBkPSJNMjExLjMzNCAyMDYuNzQySDE0Ljc3NGMyMy4zMzYgNDcuODM5IDcyLjIyNiA4MC45IDEyOS4wNDUgODAuOSA0NS4zOTMgMCA4NS44MTYtMjEuMDg4IDExMi4xOC01My45MzNhMTM2LjYgMTM2LjYgMCAwIDAtMTMuOTg3LTE0Ljk0Yy04LjM2LTcuNzIxLTE5LjI5OS0xMi4wMjctMzAuNjc4LTEyLjAyNyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OCI+PHRpdGxlPkVsYXN0aWNzZWFyY2g8L3RpdGxlPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0wIDE0My44MmMwIDEyLjQ0IDEuNzQ0IDI0LjQ0MSA0LjcxIDM1Ljk1NmgxNzUuMDY3YzE5Ljg1NiAwIDM1Ljk1NS0xNi4xIDM1Ljk1NS0zNS45NTYgMC0xOS44NjUtMTYuMS0zNS45NTUtMzUuOTU1LTM1Ljk1NUg0LjcxQzEuNzQ0IDExOS4zNzEgMCAxMzEuMzggMCAxNDMuODIiLz48cGF0aCBmaWxsPSIjZmVjNTE0IiBkPSJNMjQyLjAxMyA2OC44NjNjNS4wMjUtNC42MjkgOS43LTkuNiAxMy45ODctMTQuOTNDMjI5LjYzNiAyMS4wNzkgMTg5LjIxMyAwIDE0My44MiAwIDg3IDAgMzguMTAxIDMzLjA1MiAxNC43NzUgODAuOWgxOTYuNTU5YzExLjM4IDAgMjIuMzE5LTQuMzI0IDMwLjY3OC0xMi4wMzciLz48cGF0aCBmaWxsPSIjMDBiZmIzIiBkPSJNMjExLjMzNCAyMDYuNzQySDE0Ljc3NGMyMy4zMzYgNDcuODM5IDcyLjIyNiA4MC45IDEyOS4wNDUgODAuOSA0NS4zOTMgMCA4NS44MTYtMjEuMDg4IDExMi4xOC01My45MzNhMTM2LjYgMTM2LjYgMCAwIDAtMTMuOTg3LTE0Ljk0Yy04LjM2LTcuNzIxLTE5LjI5OS0xMi4wMjctMzAuNjc4LTEyLjAyNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuMzk0IDBDOC42ODMgMCA0LjYwOSAyLjcxNiAyLjY0NCA2LjY2N2gxNS42NDFhNC43NyA0Ljc3IDAgMCAwIDMuMDczLTEuMTFjLjQ0Ni0uMzc1Ljg2NC0uNzg1IDEuMjQ3LTEuMjQzbC4wMDEtLjAwMkExMS45NyAxMS45NyAwIDAgMCAxMy4zOTQgME0xLjgwNCA4Ljg4OWExMiAxMiAwIDAgMCAwIDYuMjIyaDE0LjdhMy4xMTEgMy4xMTEgMCAxIDAgMC02LjIyMnptLjg0IDguNDQ0QzQuNjEgMjEuMjgzIDguNjg0IDI0IDEzLjM5NSAyNGMzLjcwMSAwIDcuMDExLTEuNjc3IDkuMjEyLTQuMzEybC0uMDAxLS4wMDJhMTAgMTAgMCAwIDAtMS4yNDctMS4yNDMgNC43NyA0Ljc3IDAgMCAwLTMuMDczLTEuMTF6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ElasticsearchLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Elasticsearch, brand colour #005571. */
export function ElasticsearchLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Elasticsearch", style, ...props }: ElasticsearchLogoProps) {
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

export default ElasticsearchLogo;
