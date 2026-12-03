// Jira logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJqaXJhLWEiIHgxPSI5OC4wMzElIiB4Mj0iNTguODg4JSIgeTE9Ii4xNjElIiB5Mj0iNDAuNzY2JSI+PHN0b3Agb2Zmc2V0PSIxOCUiIHN0b3AtY29sb3I9IiMwMDUyY2MiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyNjg0ZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iamlyYS1iIiB4MT0iMTAwLjY2NSUiIHgyPSI1NS40MDIlIiB5MT0iLjQ1NSUiIHkyPSI0NC43MjclIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNTJjYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMyNjg0ZmYiIGQ9Ik0yNDQuNjU4IDBIMTIxLjcwN2E1NS41IDU1LjUgMCAwIDAgNTUuNTAyIDU1LjUwMmgyMi42NDlWNzcuMzdjLjAyIDMwLjYyNSAyNC44NDEgNTUuNDQ3IDU1LjQ2NiA1NS40NjdWMTAuNjY2QzI1NS4zMjQgNC43NzcgMjUwLjU1IDAgMjQ0LjY1OCAwIi8+PHBhdGggZmlsbD0idXJsKCNqaXJhLWEpIiBkPSJNMTgzLjgyMiA2MS4yNjJINjAuODcyYy4wMTkgMzAuNjI1IDI0Ljg0IDU1LjQ0NyA1NS40NjYgNTUuNDY3aDIyLjY0OXYyMS45MzhjLjAzOSAzMC42MjUgMjQuODc3IDU1LjQzIDU1LjUwMiA1NS40M1Y3MS45M2MwLTUuODkxLTQuNzc2LTEwLjY2Ny0xMC42NjctMTAuNjY3Ii8+PHBhdGggZmlsbD0idXJsKCNqaXJhLWIpIiBkPSJNMTIyLjk1MSAxMjIuNDg5SDBjMCAzMC42NTMgMjQuODUgNTUuNTAyIDU1LjUwMiA1NS41MDJoMjIuNzJ2MjEuODY3Yy4wMiAzMC41OTcgMjQuNzk4IDU1LjQwOCA1NS4zOTYgNTUuNDY2VjEzMy4xNTZjMC01Ljg5MS00Ljc3Ni0xMC42NjctMTAuNjY3LTEwLjY2NyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJqaXJhLWEiIHgxPSI5OC4wMzElIiB4Mj0iNTguODg4JSIgeTE9Ii4xNjElIiB5Mj0iNDAuNzY2JSI+PHN0b3Agb2Zmc2V0PSIxOCUiIHN0b3AtY29sb3I9IiMwMDU4ZGIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyNjg0ZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iamlyYS1iIiB4MT0iMTAwLjY2NSUiIHgyPSI1NS40MDIlIiB5MT0iLjQ1NSUiIHkyPSI0NC43MjclIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNThkYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMyNjg0ZmYiIGQ9Ik0yNDQuNjU4IDBIMTIxLjcwN2E1NS41IDU1LjUgMCAwIDAgNTUuNTAyIDU1LjUwMmgyMi42NDlWNzcuMzdjLjAyIDMwLjYyNSAyNC44NDEgNTUuNDQ3IDU1LjQ2NiA1NS40NjdWMTAuNjY2QzI1NS4zMjQgNC43NzcgMjUwLjU1IDAgMjQ0LjY1OCAwIi8+PHBhdGggZmlsbD0idXJsKCNqaXJhLWEpIiBkPSJNMTgzLjgyMiA2MS4yNjJINjAuODcyYy4wMTkgMzAuNjI1IDI0Ljg0IDU1LjQ0NyA1NS40NjYgNTUuNDY3aDIyLjY0OXYyMS45MzhjLjAzOSAzMC42MjUgMjQuODc3IDU1LjQzIDU1LjUwMiA1NS40M1Y3MS45M2MwLTUuODkxLTQuNzc2LTEwLjY2Ny0xMC42NjctMTAuNjY3Ii8+PHBhdGggZmlsbD0idXJsKCNqaXJhLWIpIiBkPSJNMTIyLjk1MSAxMjIuNDg5SDBjMCAzMC42NTMgMjQuODUgNTUuNTAyIDU1LjUwMiA1NS41MDJoMjIuNzJ2MjEuODY3Yy4wMiAzMC41OTcgMjQuNzk4IDU1LjQwOCA1NS4zOTYgNTUuNDY2VjEzMy4xNTZjMC01Ljg5MS00Ljc3Ni0xMC42NjctMTAuNjY3LTEwLjY2NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTcxIDExLjUxM0gwYTUuMjIgNS4yMiAwIDAgMCA1LjIzMiA1LjIxNWgyLjEzdjIuMDU3QTUuMjE1IDUuMjE1IDAgMCAwIDEyLjU3NSAyNFYxMi41MThhMS4wMDUgMS4wMDUgMCAwIDAtMS4wMDUtMS4wMDV6bTUuNzIzLTUuNzU2SDUuNzM2YTUuMjE1IDUuMjE1IDAgMCAwIDUuMjE1IDUuMjE0aDIuMTI5djIuMDU4YTUuMjIgNS4yMiAwIDAgMCA1LjIxNSA1LjIxNFY2Ljc1OGExIDEgMCAwIDAtMS4wMDEtMS4wMDFNMjMuMDEzIDBIMTEuNDU1YTUuMjE1IDUuMjE1IDAgMCAwIDUuMjE1IDUuMjE1aDIuMTI5djIuMDU3QTUuMjE1IDUuMjE1IDAgMCAwIDI0IDEyLjQ4M1YxLjAwNUExIDEgMCAwIDAgMjMuMDEzIDAiLz48L3N2Zz4K\") center / contain no-repeat";

export type JiraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Jira, brand colour #0052CC. */
export function JiraLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Jira", style, ...props }: JiraLogoProps) {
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

export default JiraLogo;
