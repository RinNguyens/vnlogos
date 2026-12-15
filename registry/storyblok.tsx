// Storyblok logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDMwMiI+PHRpdGxlPnN0b3J5YmxvazwvdGl0bGU+PHBhdGggZmlsbD0iIzBhYjNhZiIgZD0ibTI0NC41IDAtLjI4LjNjNy4xNSAwIDExLjUzIDUuNTMgMTEuNzcgMTIuMzFsLjAxLjZ2MjMwLjU1YzAgNy4xMi00LjE2IDExLjQ4LTEwLjg1IDExLjczbC0uNjQuMDJIODkuNTZsLTQyLjQyIDQ1Ljgydi00Ni4xMUgxMi45N2MtNi44NyAwLTEyLjYyLTQuMTUtMTIuOTUtMTAuODVsLS4wMi0uNjJWMTIuOTJDMCA2LjA3IDUuNTcuMzIgMTIuNjUuMDJsLjYtLjAyem0tNzguOTMgNDYuOTlINDcuMTN2MTY0LjQ3aDEwNC4yOWM3Ljk1IDAgMTUuNjItMS40NyAyMi42OC0zLjIzIDYuNi0xLjM3IDEyLjQzLTQuMjggMTcuNzMtNy41MmwxLjEzLS43YTM1LjYgMzUuNiAwIDAgMCAxMi4wOC0xMS45NGwuNTgtMWgtLjNjMi45NC01LjI3IDQuNDItMTEuNDQgNC40Mi0xOC43OCAwLTExLjQ1LTIuNjYtMjAuNTctNy45Ni0yNy42Mi01LjU5LTYuNzQtMTIuOTYtMTEuNDUtMjIuMzgtMTQuMDlhMzYuOCAzNi44IDAgMCAwIDE3LjY3LTE1Ljg2YzMuODMtNy4wNSA1LjktMTQuMzkgNS45LTIyLjAyYTQ0IDQ0IDAgMCAwLTEwLjAyLTI4LjQ5IDQxIDQxIDAgMCAwLTExLjc4LTkuNCAzMCAzMCAwIDAgMC0xNC40NS0zLjh6bS0xNi45MyA5MS45MmMzLjQgMCA1Ljk2IDEuNjYgOC4yMyA0LjQ1YTE2LjQgMTYuNCAwIDAgMSAzLjEyIDEwYzAgNC4xNi0xLjQyIDcuNS0zLjY4IDkuNzJhMTQgMTQgMCAwIDEtOC4zNiAzLjU5bC0uNzMuMDJIODkuNlYxMzguOXptLTQuODItNTUuNTZhMTEuNSAxMS41IDAgMCAxIDcuMzcgMi43OGMyIDEuOTQgMy4xMyA1IDMuMTMgOS4xNiAwIDQuNDYtMS4wMSA3LjkzLTMuMjggOS43bC0uNDEuM2MtMi4xIDEuNTQtNC42OCAyLjg1LTcuMyAzLjA0bC0uNjUuMDJIODkuNnYtMjV6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuOTUgMTEuNDZIOS4xdjIuMzRoNC43NXEuNDItLjAyLjc0LS4zLjMtLjI5LjMtLjgyYTEuNCAxLjQgMCAwIDAtLjI1LS44NHEtLjI3LS4zNy0uNjgtLjM4bS4xNy0yLjgzcS4zLS4yMi4zLS44NC0uMDEtLjUyLS4yNi0uNzdhMSAxIDAgMCAwLS42LS4yNEg5LjA5djIuMWg0LjM3cS4zNy0uMDEuNjYtLjI1TTIxLjI1IDBIMi45Yy0uNTggMC0xLjA1LjQ3LTEuMDUgMS4wM3YxOC4zOWMwIC41Ni40Ny45IDEuMDMuOWgyLjcxVjI0bDMuMzctMy42NWgxMi4zYy41NiAwIC45Mi0uMzUuOTItLjkzVjEuMDVjMC0uNTYtLjM2LTEuMDMtLjk0LTEuMDN6bS0zLjA5IDE0LjlhMyAzIDAgMCAxLTEgMS4wM2MtLjQ1LjI4LS45NC41NC0xLjUuNjZxLS44NS4yMy0xLjguMjVINS41OFYzLjc0aDkuNHEuNyAwIDEuMjQuM3QuOTQuNzZjLjUyLjY0LjggMS40NC44IDIuMjdxMCAuOS0uNDggMS43NWEzIDMgMCAwIDEtMS40IDEuMjZxMS4xMi4zMiAxLjc4IDEuMTMuNjMuODMuNjMgMi4yIDAgLjg2LS4zNSAxLjV6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type StoryblokLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Storyblok, brand colour #09B3AF. */
export function StoryblokLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Storyblok", style, ...props }: StoryblokLogoProps) {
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

export default StoryblokLogo;
