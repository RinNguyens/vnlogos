// Bitbucket logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiaXRidWNrZXQtYSIgeDE9IjEwOC42MyUiIHgyPSI0Ni45MyUiIHkxPSIxMy44MiUiIHkyPSI3OC43OCUiPjxzdG9wIG9mZnNldD0iMTglIiBzdG9wLWNvbG9yPSIjMDA1MmNjIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGcgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTEwMS4yNyAxNTIuNTZoNTMuNDVsMTIuOS03NS4zMkg4Ny4wNnoiLz48cGF0aCBmaWxsPSIjMjY4NGZmIiBkPSJNOC4zIDBBOC4yIDguMiAwIDAgMCAuMSA5LjUybDM0LjgzIDIxMS4zN2ExMS4xNiAxMS4xNiAwIDAgMCAxMC45IDkuM2gxNjcuMDRhOC4yIDguMiAwIDAgMCA4LjItNi44OEwyNTUuOSA5LjU2YTguMiA4LjIgMCAwIDAtOC4yLTkuNTJ6bTE0Ni42MiAxNTIuNzdoLTUzLjMxTDg3LjE3IDc3LjM1aDgwLjY3eiIvPjxwYXRoIGZpbGw9InVybCgjYml0YnVja2V0LWEpIiBkPSJNMjQ0LjYxIDc3LjI0aC03Ni45MmwtMTIuOSA3NS4zNkgxMDEuNWwtNjIuOSA3NC42N2ExMSAxMSAwIDAgMCA3LjE3IDIuN2gxNjYuOTVhOC4yIDguMiAwIDAgMCA4LjItNi44OXoiLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJiaXRidWNrZXQtYSIgeDE9IjEwOC42MyUiIHgyPSI0Ni45MyUiIHkxPSIxMy44MiUiIHkyPSI3OC43OCUiPjxzdG9wIG9mZnNldD0iMTglIiBzdG9wLWNvbG9yPSIjMDA1OGRiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMjY4NGZmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PGcgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTEwMS4yNyAxNTIuNTZoNTMuNDVsMTIuOS03NS4zMkg4Ny4wNnoiLz48cGF0aCBmaWxsPSIjMjY4NGZmIiBkPSJNOC4zIDBBOC4yIDguMiAwIDAgMCAuMSA5LjUybDM0LjgzIDIxMS4zN2ExMS4xNiAxMS4xNiAwIDAgMCAxMC45IDkuM2gxNjcuMDRhOC4yIDguMiAwIDAgMCA4LjItNi44OEwyNTUuOSA5LjU2YTguMiA4LjIgMCAwIDAtOC4yLTkuNTJ6bTE0Ni42MiAxNTIuNzdoLTUzLjMxTDg3LjE3IDc3LjM1aDgwLjY3eiIvPjxwYXRoIGZpbGw9InVybCgjYml0YnVja2V0LWEpIiBkPSJNMjQ0LjYxIDc3LjI0aC03Ni45MmwtMTIuOSA3NS4zNkgxMDEuNWwtNjIuOSA3NC42N2ExMSAxMSAwIDAgMCA3LjE3IDIuN2gxNjYuOTVhOC4yIDguMiAwIDAgMCA4LjItNi44OXoiLz48L2c+PC9zdmc+Cg==";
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
