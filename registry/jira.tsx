// Jira logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJqaXJhLWEiIHgxPSI5OC4wMyUiIHgyPSI1OC44OSUiIHkxPSIuMTYlIiB5Mj0iNDAuNzclIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNTJjYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJqaXJhLWIiIHgxPSIxMDAuNjclIiB4Mj0iNTUuNCUiIHkxPSIuNDYlIiB5Mj0iNDQuNzMlIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNTJjYyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMyNjg0ZmYiIGQ9Ik0yNDQuNjYgMEgxMjEuN2E1NS41IDU1LjUgMCAwIDAgNTUuNSA1NS41aDIyLjY1djIxLjg3YTU1LjUgNTUuNSAwIDAgMCA1NS40NiA1NS40N1YxMC42N2MwLTUuOS00Ljc3LTEwLjY3LTEwLjY2LTEwLjY3Ii8+PHBhdGggZmlsbD0idXJsKCNqaXJhLWEpIiBkPSJNMTgzLjgyIDYxLjI2SDYwLjg3YTU1LjUgNTUuNSAwIDAgMCA1NS40NyA1NS40N2gyMi42NXYyMS45NGE1NS41IDU1LjUgMCAwIDAgNTUuNSA1NS40M1Y3MS45M2MwLTUuOS00Ljc4LTEwLjY3LTEwLjY3LTEwLjY3Ii8+PHBhdGggZmlsbD0idXJsKCNqaXJhLWIpIiBkPSJNMTIyLjk1IDEyMi40OUgwYTU1LjUgNTUuNSAwIDAgMCA1NS41IDU1LjVoMjIuNzJ2MjEuODdhNTUuNSA1NS41IDAgMCAwIDU1LjQgNTUuNDZWMTMzLjE2YzAtNS45LTQuNzgtMTAuNjctMTAuNjctMTAuNjciLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJqaXJhLWEiIHgxPSI5OC4wMyUiIHgyPSI1OC44OSUiIHkxPSIuMTYlIiB5Mj0iNDAuNzclIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNThkYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJqaXJhLWIiIHgxPSIxMDAuNjclIiB4Mj0iNTUuNCUiIHkxPSIuNDYlIiB5Mj0iNDQuNzMlIj48c3RvcCBvZmZzZXQ9IjE4JSIgc3RvcC1jb2xvcj0iIzAwNThkYiIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzI2ODRmZiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiMyNjg0ZmYiIGQ9Ik0yNDQuNjYgMEgxMjEuN2E1NS41IDU1LjUgMCAwIDAgNTUuNSA1NS41aDIyLjY1djIxLjg3YTU1LjUgNTUuNSAwIDAgMCA1NS40NiA1NS40N1YxMC42N2MwLTUuOS00Ljc3LTEwLjY3LTEwLjY2LTEwLjY3Ii8+PHBhdGggZmlsbD0idXJsKCNqaXJhLWEpIiBkPSJNMTgzLjgyIDYxLjI2SDYwLjg3YTU1LjUgNTUuNSAwIDAgMCA1NS40NyA1NS40N2gyMi42NXYyMS45NGE1NS41IDU1LjUgMCAwIDAgNTUuNSA1NS40M1Y3MS45M2MwLTUuOS00Ljc4LTEwLjY3LTEwLjY3LTEwLjY3Ii8+PHBhdGggZmlsbD0idXJsKCNqaXJhLWIpIiBkPSJNMTIyLjk1IDEyMi40OUgwYTU1LjUgNTUuNSAwIDAgMCA1NS41IDU1LjVoMjIuNzJ2MjEuODdhNTUuNSA1NS41IDAgMCAwIDU1LjQgNTUuNDZWMTMzLjE2YzAtNS45LTQuNzgtMTAuNjctMTAuNjctMTAuNjciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuNTcgMTEuNTFIMGE1LjIgNS4yIDAgMCAwIDUuMjMgNS4yMmgyLjEzdjIuMDZBNS4yIDUuMiAwIDAgMCAxMi41NyAyNFYxMi41MmExIDEgMCAwIDAtMS0xbTUuNzItNS43NUg1Ljc0YTUuMiA1LjIgMCAwIDAgNS4yMSA1LjIxaDIuMTN2Mi4wNmE1LjIgNS4yIDAgMCAwIDUuMjIgNS4yMVY2Ljc2YTEgMSAwIDAgMC0xLTFNMjMgMEgxMS40NWE1LjIgNS4yIDAgMCAwIDUuMjIgNS4yMmgyLjEzdjIuMDVhNS4yIDUuMiAwIDAgMCA1LjIgNS4yMVYxYTEgMSAwIDAgMC0uOTktMSIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
