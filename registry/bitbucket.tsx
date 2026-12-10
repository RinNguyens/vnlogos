// Bitbucket logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiaXRidWNrZXQtYSIgeDE9IjEwOC42MzMlIiB4Mj0iNDYuOTI3JSIgeTE9IjEzLjgxOCUiIHkyPSI3OC43NzYlIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNTJjYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxnIGZpbGw9Im5vbmUiPjxwYXRoIGQ9Ik0xMDEuMjcyIDE1Mi41NjFoNTMuNDQ5bDEyLjkwMS03NS4zMkg4Ny4wNnoiLz48cGF0aCBmaWxsPSIjMjY4NGZmIiBkPSJNOC4zMDggMEE4LjIwMiA4LjIwMiAwIDAgMCAuMTA2IDkuNTE2bDM0LjgxOSAyMTEuMzczYTExLjE1NSAxMS4xNTUgMCAwIDAgMTAuOTA5IDkuMzFoMTY3LjA0YTguMiA4LjIgMCAwIDAgOC4yMDEtNi44OWwzNC44Mi0yMTMuNzUyYTguMjAyIDguMjAyIDAgMCAwLTguMjAzLTkuNTE0em0xNDYuNjE2IDE1Mi43NjhoLTUzLjMxNWwtMTQuNDM2LTc1LjQyaDgwLjY3eiIvPjxwYXRoIGZpbGw9InVybCgjYml0YnVja2V0LWEpIiBkPSJNMjQ0LjYxIDc3LjI0MmgtNzYuOTE2bC0xMi45MDkgNzUuMzZoLTUzLjI3MmwtNjIuOTAyIDc0LjY2M2ExMS4xIDExLjEgMCAwIDAgNy4xNzEgMi43MDRIMjEyLjczYTguMTk2IDguMTk2IDAgMCAwIDguMTk2LTYuODg0eiIvPjwvZz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiaXRidWNrZXQtYSIgeDE9IjEwOC42MzMlIiB4Mj0iNDYuOTI3JSIgeTE9IjEzLjgxOCUiIHkyPSI3OC43NzYlIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNThkYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxnIGZpbGw9Im5vbmUiPjxwYXRoIGQ9Ik0xMDEuMjcyIDE1Mi41NjFoNTMuNDQ5bDEyLjkwMS03NS4zMkg4Ny4wNnoiLz48cGF0aCBmaWxsPSIjMjY4NGZmIiBkPSJNOC4zMDggMEE4LjIwMiA4LjIwMiAwIDAgMCAuMTA2IDkuNTE2bDM0LjgxOSAyMTEuMzczYTExLjE1NSAxMS4xNTUgMCAwIDAgMTAuOTA5IDkuMzFoMTY3LjA0YTguMiA4LjIgMCAwIDAgOC4yMDEtNi44OWwzNC44Mi0yMTMuNzUyYTguMjAyIDguMjAyIDAgMCAwLTguMjAzLTkuNTE0em0xNDYuNjE2IDE1Mi43NjhoLTUzLjMxNWwtMTQuNDM2LTc1LjQyaDgwLjY3eiIvPjxwYXRoIGZpbGw9InVybCgjYml0YnVja2V0LWEpIiBkPSJNMjQ0LjYxIDc3LjI0MmgtNzYuOTE2bC0xMi45MDkgNzUuMzZoLTUzLjI3MmwtNjIuOTAyIDc0LjY2M2ExMS4xIDExLjEgMCAwIDAgNy4xNzEgMi43MDRIMjEyLjczYTguMTk2IDguMTk2IDAgMCAwIDguMTk2LTYuODg0eiIvPjwvZz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjc3OCAxLjIxM2EuNzY4Ljc2OCAwIDAgMC0uNzY4Ljg5MmwzLjI2MyAxOS44MWMuMDg0LjUuNTE1Ljg2OCAxLjAyMi44NzNIMTkuOTVhLjc3Ljc3IDAgMCAwIC43Ny0uNjQ2bDMuMjctMjAuMDNhLjc2OC43NjggMCAwIDAtLjc2OC0uODkxek0xNC41MiAxNS41M0g5LjUyMkw4LjE3IDguNDY2aDcuNTYxeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type BitbucketLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Bitbucket, brand colour #0052CC. */
export function BitbucketLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Bitbucket", style, ...props }: BitbucketLogoProps) {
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

export default BitbucketLogo;
