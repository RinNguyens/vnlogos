// Keycloak logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0wLjkgLTAuODggNDYuMDEgNDEuNjMiPjx0aXRsZT5LZXljbG9hazwvdGl0bGU+PHBhdGggZmlsbD0iIzRkNGQ0ZCIgZD0iTTUuOCA5Ljg3IDExLjUgMGgyMy4wMmw1LjY5IDkuOTZWMjkuOWwtNS42OSA5Ljk1LTIzLjAxLjAxLTUuNzgtOS45NnoiLz48cGF0aCBmaWxsPSIjZWRlZGVkIiBkPSJNNS43NCAyOS45SDE2LjFsLTUuNy0xMC4wNSA0LjY0LTkuOThINS44TDAgMTkuOTMiLz48cGF0aCBmaWxsPSIjZTBlMGUwIiBkPSJNMTkuMjYgMjkuOWg3LjU4bDYuNy05Ljc4LTYuNTgtMTAuMTZoLTguOTJsLTUuMzggOS44MnoiLz48cGF0aCBmaWxsPSIjYWNhY2FjIiBkPSJtMCAxOS45MyA1Ljc0IDkuOTdIMTYuMWwtNS42My05LjkzeiIvPjxwYXRoIGZpbGw9IiM5ZTllOWUiIGQ9Im0xMi43NyAxOS45MyA2LjQ5IDkuOTdoNy41OGw2LjYtOS45NnoiLz48cGF0aCBmaWxsPSIjMDBiOGUzIiBkPSJtMTUuMzQgMTkuOTQtMS45Ni41Ny0xLjg3LS41NyA3LjY2LTEzLjI5IDEuOTIgMy4zMiIvPjxwYXRoIGZpbGw9IiMzM2M2ZTkiIGQ9Im0yMS4wOSAyOS45LTEuOTEgMy4zMy01LjEtNS41LTIuNTgtNy43OWgzLjg0Ii8+PHBhdGggZmlsbD0iIzAwOGFhYSIgZD0ibTExLjUgMTkuOTQtMS45IDMuMzItMS45My0zLjMgMS45NS0zLjM5IDUuNzMtOS45MmgzLjg0Ii8+PHBhdGggZmlsbD0iI2Q0ZDRkNCIgZD0iTTMyLjYgMjkuOWgxMS42Mkw0NC4yIDkuOTVIMzIuNnoiLz48cGF0aCBmaWxsPSIjOTE5MTkxIiBkPSJNMzIuNiAxOS45N3Y5LjkzaDExLjZ2LTkuOTN6Ii8+PHBhdGggZmlsbD0iIzAwYjhlMyIgZD0iTTE5LjE4IDMzLjIzaC0zLjg0TDkuNiAyMy4yNmwxLjkxLTMuMzJ6Ii8+PHBhdGggZmlsbD0iIzAwOGFhYSIgZD0ibTM0LjUyIDE5Ljk0LTcuNjcgMTMuMjljLS43LTEuMDQtMS45MS0zLjMzLTEuOTEtMy4zM2w1Ljc1LTkuOTZ6Ii8+PHBhdGggZmlsbD0iIzAwYjhlMyIgZD0iTTMwLjY4IDMzLjIzaC0zLjgzbDcuNjctMTMuMyAxLjkyLTMuMyAxLjkyIDMuMzNtLTMuODQtLjAyaC0zLjgzbC01Ljc1LTkuOTcgMS45LTMuMzIgNC42NiA1LjkyeiIvPjxwYXRoIGZpbGw9IiMzM2M2ZTkiIGQ9Im0zNi40NCAxNi42Mi0xLjkyIDMuMzItNy42OC0xMy4yOWgzLjg0eiIvPjwvc3ZnPgo=";

export type KeycloakLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Keycloak, brand colour #00B8E3. */
export function KeycloakLogo({ size = 48, alt = "Keycloak", style, ...props }: KeycloakLogoProps) {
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

export default KeycloakLogo;
