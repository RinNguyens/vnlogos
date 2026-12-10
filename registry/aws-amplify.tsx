// AWS Amplify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MSI+PHRpdGxlPkFtcGxpZnk8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWFtcGxpZnktYSIgeDE9IjEwMCUiIHgyPSIwJSIgeTE9IjIyLjE3MiUiIHkyPSI3Ny44MjglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZjkwIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjZmZjMzAwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhd3MtYW1wbGlmeS1hKSIgZD0iTTU1LjcxIDE1OC40NzZoNzIuMTA2bDE4LjQ3IDMyLjUwOEgwbDUxLjM2NC04OS4wMDZMNzIuODkgNjQuNzA2bDE4LjQ4IDMyLjAyMnpNODIuNiA0Ny44NWwxNy43NDQtMzAuNzQ2IDEwMC40MiAxNzMuODhoLTM1LjU2MnpNMTEwLjIyMSAwaDM1LjUxNkwyNTYgMTkwLjk4NGgtMzUuNTZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MSI+PHRpdGxlPkFtcGxpZnk8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYXdzLWFtcGxpZnktYSIgeDE9IjEwMCUiIHgyPSIwJSIgeTE9IjIyLjE3MiUiIHkyPSI3Ny44MjglIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSJjdXJyZW50Q29sb3IiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9ImN1cnJlbnRDb2xvciIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTU1LjcxIDE1OC40NzZoNzIuMTA2bDE4LjQ3IDMyLjUwOEgwbDUxLjM2NC04OS4wMDZMNzIuODkgNjQuNzA2bDE4LjQ4IDMyLjAyMnpNODIuNiA0Ny44NWwxNy43NDQtMzAuNzQ2IDEwMC40MiAxNzMuODhoLTM1LjU2MnpNMTEwLjIyMSAwaDM1LjUxNkwyNTYgMTkwLjk4NGgtMzUuNTZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AwsAmplifyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AWS Amplify, brand colour #FF9900. */
export function AwsAmplifyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AWS Amplify", style, ...props }: AwsAmplifyLogoProps) {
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

export default AwsAmplifyLogo;
