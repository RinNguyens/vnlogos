// Shopify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI5MiI+PHBhdGggZmlsbD0iIzk1YmY0NiIgZD0iTTIyMy43NyA1Ny4zNGEyLjggMi44IDAgMCAwLTIuNTMtMi4zNmwtMjMuMzktMS43NC0xNy4yLTE3LjFjLTEuNy0xLjctNS4wMy0xLjE4LTYuMzMtLjhsLTguNjcgMi42OGMtNS4xOC0xNC45MS0xNC4zMy0yOC42LTMwLjQtMjguNnEtLjY3IDAtMS4zNy4wNEMxMjkuMzEgMy40IDEyMy42NC43OCAxMTguNzUuNzggODEuMjguNzggNjMuMzkgNDcuNiA1Ny43NyA3MS40bC0yNi4yMiA4LjE0Yy04LjEyIDIuNTUtOC4zOCAyLjgtOS40NSAxMC40NkMyMS4zIDk1LjguMDQgMjYwLjI0LjA0IDI2MC4yNGwxNjUuNjggMzEuMDQgODkuNzctMTkuNDJTMjIzLjk3IDU4LjggMjIzLjc3IDU3LjM0bS02Ny4yOC0xNi41LTE0LjAyIDQuMzUuMDEtMy4wM2MwLTkuMjYtMS4yOC0xNi43Mi0zLjM1LTIyLjYzIDguMjkgMS4wNCAxMy44IDEwLjQ3IDE3LjM2IDIxLjMybS0yNy42NC0xOS40OWMyLjMgNS43OCAzLjggMTQuMDYgMy44IDI1LjI0djEuNjNsLTI4Ljk2IDguOTZjNS41OC0yMS41MSAxNi4wMy0zMS45IDI1LjE2LTM1LjgzbS0xMS4xMy0xMC41M2MxLjYyIDAgMy4yNS41NSA0LjggMS42Mi0xMiA1LjY1LTI0Ljg3IDE5Ljg4LTMwLjMgNDguM2wtMjIuOSA3LjA4YzYuMzctMjEuNjcgMjEuNDktNTcgNDguNC01NyIvPjxwYXRoIGZpbGw9IiM1ZThlM2UiIGQ9Im0yMjEuMjQgNTQuOTgtMjMuMzktMS43NC0xNy4yLTE3LjFhNC4zIDQuMyAwIDAgMC0yLjQtMS4xbC0xMi41MyAyNTYuMjQgODkuNzctMTkuNDJTMjIzLjk3IDU4LjggMjIzLjc3IDU3LjM0YTIuOCAyLjggMCAwIDAtMi41My0yLjM2Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTEzNS4yNCAxMDQuNTktMTEuMDcgMzIuOTJzLTkuNy01LjE3LTIxLjU4LTUuMTdjLTE3LjQzIDAtMTguMyAxMC45My0xOC4zIDEzLjY5IDAgMTUuMDQgMzkuMiAyMC44IDM5LjIgNTYuMDIgMCAyNy43Mi0xNy41OSA0NS41Ni00MS4yOSA0NS41Ni0yOC40NCAwLTQyLjk4LTE3LjctNDIuOTgtMTcuN2w3LjYyLTI1LjE2czE0Ljk1IDEyLjg0IDI3LjU2IDEyLjg0YzguMjQgMCAxMS42LTYuNSAxMS42LTExLjI0IDAtMTkuNjEtMzIuMTYtMjAuNDktMzIuMTYtNTIuNzIgMC0yNy4xMyAxOS40Ny01My4zOCA1OC43Ny01My4zOCAxNS4xNSAwIDIyLjYzIDQuMzQgMjIuNjMgNC4zNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMTUuMzQgMjMuOTggNy4yMS0xLjU2LTIuNjItMTcuNzNjLS4wMi0uMTItLjEyLS4yLS4yMS0uMmwtMS45My0uMTNzLTEuMjgtMS4yNy0xLjQ0LTEuNDFsLS4xMi0uMDgtLjkyIDIxLjF6TTExLjcgMTEuM3MtLjgxLS40My0xLjc3LS40M2MtMS40NSAwLTEuNS45LTEuNSAxLjE0IDAgMS4yMyAzLjIzIDEuNzIgMy4yMyA0LjYzIDAgMi4zLTEuNDQgMy43Ni0zLjQgMy43Ni0yLjM2IDAtMy41NC0xLjQ2LTMuNTQtMS40NmwuNjQtMi4wOXMxLjI1IDEuMDcgMi4yOCAxLjA3YS45NC45NCAwIDAgMCAuOTgtLjk0YzAtMS42MS0yLjY2LTEuNjktMi42Ni00LjM1LS4wMy0yLjI0IDEuNTctNC40MiA0LjgzLTQuNDIgMS4yNiAwIDEuODcuMzYgMS44Ny4zNmwtLjk0IDIuNzJ6TTExLjE3LjgycS4yIDAgLjQuMTRjLS45OC40Ni0yLjA2IDEuNjMtMi41IDMuOTlsLTEuOS41N2MuNTMtMS43OCAxLjc4LTQuNjkgNC00LjY5em0xLjI0IDIuOTV2LjEzbC0yLjQuNzRjLjQ3LTEuNzggMS4zMy0yLjY1IDIuMDktMi45Ny4xOS41LjMgMS4xNy4zIDIuMW0uNTQtMi4yNGMuNy4wOCAxLjE0Ljg3IDEuNDMgMS43NmwtMS4xNS4zN1YzLjRxMC0xLjEyLS4yOC0xLjg3bTMgMS4zLS4wOC4wMS0uNzIuMjFDMTQuNzIgMS44MyAxMy45Ny43IDEyLjY0LjdoLS4xMmMtLjM4LS40OS0uODUtLjctMS4yNS0uNy0zLjExIDAtNC42IDMuODgtNS4wNyA1Ljg1bC0yLjE2LjY3Yy0uNjcuMjEtLjcuMjMtLjc3Ljg3LS4wOC40Ni0xLjgzIDE0LjA2LTEuODMgMTQuMDZMMTUgMjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ShopifyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Shopify, brand colour #7AB55C. */
export function ShopifyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Shopify", style, ...props }: ShopifyLogoProps) {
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

export default ShopifyLogo;
