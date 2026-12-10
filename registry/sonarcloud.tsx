// SonarCloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMiI+PHRpdGxlPlNvbmFyQ2xvdWQ8L3RpdGxlPjxwYXRoIGZpbGw9IiNmMzcwMmEiIGQ9Ik0yMzkgMTA0LjE3OGE3NS42IDc1LjYgMCAwIDAtMzYuMDI3LTI1LjE0MXYtLjkxNUMyMDIuOTczIDM1LjA4MiAxNjkuMzEgMCAxMjcuODEgMCA4Ni4yOCAwIDUyLjYgMzUuMDA1IDUyLjYgNzguMTM3djEuMDY3QzIyLjIgODkuMTYgMCAxMTguNzY4IDAgMTUzLjY5OGMwIDQzLjA0IDMzLjY5NCA3OC4xMzcgNzUuMTk1IDc4LjEzN2E3My42NyA3My42NyAwIDAgMCA1Mi44MjgtMjIuNDg5IDczLjQ0IDczLjQ0IDAgMCAwIDUyLjc2NyAyMi40ODljNDEuNDI0IDAgNzUuMjEtMzUuMDA2IDc1LjIxLTc4LjEzNyAwLTE3Ljk5MS02LjA5OS0zNS41ODUtMTctNDkuNTJtLTU4LjIxIDEwNy44OThjLTMwLjk2NSAwLTU2LjE4Mi0yNi4xOTQtNTYuMTgyLTU4LjM5NGE5LjcxIDkuNzEgMCAwIDAtOS40OTktOS44NDkgOS42NjYgOS42NjYgMCAwIDAtOS41MTMgOS44NjUgODAuNCA4MC40IDAgMCAwIDEwLjYxMSAzOS45NzUgNTUgNTUgMCAwIDEtNDEuMDEyIDE4LjQ5NGMtMzAuOTggMC01Ni4yMTMtMjYuMjA4LTU2LjIxMy01OC4zOTMgMC0zMi4xNyAyNS4yMzItNTguMzc4IDU2LjIxMy01OC4zNzggNi43MDggMCAxMy4yMzMgMS4yNSAxOS40ODQgMy41NjcuMDc3IDAgLjEzOC4wNzcuMjE0LjA3NyAyLjE2NS43NjIgNS4yMTQgMi4yNCA2LjE2IDMuMDY0YTkuMTUgOS4xNSAwIDAgMCAxMy4zMjQtMS4wNjcgMTAuMDQ3IDEwLjA0NyAwIDAgMC0xLjAzNi0xMy44NzRjLTQuMTQ3LTMuNjQ0LTEwLjYxMi02LjEzLTEyLjE5Ny02LjcwOGE3Mi43IDcyLjcgMCAwIDAtMjUuODczLTQuNzI3Yy0xLjIwNSAwLTIuMzk0IDAtMy41OTguMDc2IDEuMjgtMzEuMTAyIDI1Ljk0OS01NS45NjkgNTYuMjEzLTU1Ljk2OSAzMC45NjUgMCA1Ni4xODIgMjYuMTkzIDU2LjE4MiA1OC4zOTRhNTkuNCA1OS40IDAgMCAxLTIzLjYzMiA0Ny41OTggMTAuMTEgMTAuMTEgMCAwIDAtMi4yNCAxMy42OTJjMS44MjkgMi42NTIgNC44MDIgNC4xNDcgNy43NiA0LjE0NyAxLjkwNSAwIDMuODExLS41OCA1LjUwMy0xLjgzYTc4LjczIDc4LjczIDAgMCAwIDI4Ljg5Mi00Mi44NzNjMjEuNzEgOC4zNyAzNi43OSAzMC4xNzMgMzYuNzkgNTQuODEtLjA3NyAzMi4xMS0yNS4yOTQgNTguMzAzLTU2LjM1IDU4LjMwMyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMiI+PHRpdGxlPlNvbmFyQ2xvdWQ8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIzOSAxMDQuMTc4YTc1LjYgNzUuNiAwIDAgMC0zNi4wMjctMjUuMTQxdi0uOTE1QzIwMi45NzMgMzUuMDgyIDE2OS4zMSAwIDEyNy44MSAwIDg2LjI4IDAgNTIuNiAzNS4wMDUgNTIuNiA3OC4xMzd2MS4wNjdDMjIuMiA4OS4xNiAwIDExOC43NjggMCAxNTMuNjk4YzAgNDMuMDQgMzMuNjk0IDc4LjEzNyA3NS4xOTUgNzguMTM3YTczLjY3IDczLjY3IDAgMCAwIDUyLjgyOC0yMi40ODkgNzMuNDQgNzMuNDQgMCAwIDAgNTIuNzY3IDIyLjQ4OWM0MS40MjQgMCA3NS4yMS0zNS4wMDYgNzUuMjEtNzguMTM3IDAtMTcuOTkxLTYuMDk5LTM1LjU4NS0xNy00OS41Mm0tNTguMjEgMTA3Ljg5OGMtMzAuOTY1IDAtNTYuMTgyLTI2LjE5NC01Ni4xODItNTguMzk0YTkuNzEgOS43MSAwIDAgMC05LjQ5OS05Ljg0OSA5LjY2NiA5LjY2NiAwIDAgMC05LjUxMyA5Ljg2NSA4MC40IDgwLjQgMCAwIDAgMTAuNjExIDM5Ljk3NSA1NSA1NSAwIDAgMS00MS4wMTIgMTguNDk0Yy0zMC45OCAwLTU2LjIxMy0yNi4yMDgtNTYuMjEzLTU4LjM5MyAwLTMyLjE3IDI1LjIzMi01OC4zNzggNTYuMjEzLTU4LjM3OCA2LjcwOCAwIDEzLjIzMyAxLjI1IDE5LjQ4NCAzLjU2Ny4wNzcgMCAuMTM4LjA3Ny4yMTQuMDc3IDIuMTY1Ljc2MiA1LjIxNCAyLjI0IDYuMTYgMy4wNjRhOS4xNSA5LjE1IDAgMCAwIDEzLjMyNC0xLjA2NyAxMC4wNDcgMTAuMDQ3IDAgMCAwLTEuMDM2LTEzLjg3NGMtNC4xNDctMy42NDQtMTAuNjEyLTYuMTMtMTIuMTk3LTYuNzA4YTcyLjcgNzIuNyAwIDAgMC0yNS44NzMtNC43MjdjLTEuMjA1IDAtMi4zOTQgMC0zLjU5OC4wNzYgMS4yOC0zMS4xMDIgMjUuOTQ5LTU1Ljk2OSA1Ni4yMTMtNTUuOTY5IDMwLjk2NSAwIDU2LjE4MiAyNi4xOTMgNTYuMTgyIDU4LjM5NGE1OS40IDU5LjQgMCAwIDEtMjMuNjMyIDQ3LjU5OCAxMC4xMSAxMC4xMSAwIDAgMC0yLjI0IDEzLjY5MmMxLjgyOSAyLjY1MiA0LjgwMiA0LjE0NyA3Ljc2IDQuMTQ3IDEuOTA1IDAgMy44MTEtLjU4IDUuNTAzLTEuODNhNzguNzMgNzguNzMgMCAwIDAgMjguODkyLTQyLjg3M2MyMS43MSA4LjM3IDM2Ljc5IDMwLjE3MyAzNi43OSA1NC44MS0uMDc3IDMyLjExLTI1LjI5NCA1OC4zMDMtNTYuMzUgNTguMzAzIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SonarcloudLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SonarCloud, brand colour #F3702A. */
export function SonarcloudLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SonarCloud", style, ...props }: SonarcloudLogoProps) {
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

export default SonarcloudLogo;
