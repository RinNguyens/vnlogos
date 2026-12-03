// Dependabot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NCI+PHRpdGxlPkRlcGVuZGFib3Q8L3RpdGxlPjxwYXRoIGZpbGw9IiMyYjY0Y2YiIGQ9Ik0xMTguODQgMi4xNzljNS4wODMtMi45MDIgMTMuMzEyLTIuOTA5IDE4LjQwNiAwbDEwOS41NTEgNzEuNTE0QzI1MS44OCA3Ni41OTUgMjU2IDgzLjY4IDI1NiA4OS41NDJ2OTMuMzQ1YzAgNS44NS00LjEwOSAxMi45NC05LjIwMyAxNS44NDhsLTEwOS41NTEgNzIuNTVjLTUuMDgzIDIuOTAyLTEzLjMxMiAyLjkwOS0xOC40MDYgMEw5LjIwMyAxOTguNzM2QzQuMTIgMTk1LjgzMyAwIDE4OC43NSAwIDE4Mi44ODdWODkuNTQyYzAtNS44NTEgNC4xMDktMTIuOTQgOS4yMDMtMTUuODQ5eiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNDMuMTA3IDU5Ljk1NWMxLjA1NiAwIDEuOTEzLjg1NyAxLjkxMyAxLjkxM1Y5NC4yOGg0My4yMjdhOC42MSA4LjYxIDAgMCAxIDguNjEgOC42MDlsLS4wMDIgMzMuOWg1YTIuODcgMi44NyAwIDAgMSAyLjg2OSAyLjg3djI4LjM1NWEyLjg3IDIuODcgMCAwIDEtMi44NyAyLjg3aC00Ljk5OWwuMDAxIDE2Ljk4NGE4LjYxIDguNjEgMCAwIDEtOC42MDkgOC42MDlINjguMmE4LjYxIDguNjEgMCAwIDEtOC42MS04LjYxdi0xNi45ODRoLTUuNDQzYTIuODcgMi44NyAwIDAgMS0yLjg3LTIuODd2LTI4LjM1NWEyLjg3IDIuODcgMCAwIDEgMi44Ny0yLjg3aDUuNDQzdi0zMy45YTguNjEgOC42MSAwIDAgMSA4LjYxLTguNjA4aDY4LjkyMXYtOS4xMTNsLTE1LjQuMDAxYTEuOTEzIDEuOTEzIDAgMCAxLTEuOTEzLTEuOTEzVjYxLjg2OGMwLTEuMDU2Ljg1Ni0xLjkxMyAxLjkxMy0xLjkxM3ptMjMuNjYgNzQuNzcyLS4wMzYuMDM2LTEwLjY4NSAxMC45MjlhMyAzIDAgMCAxLTQuMjQyLjA0OGwtLjAzNi0uMDM2LTMuNjU3LTMuN2EzIDMgMCAwIDAtNC4yNjcgMGwtMy43MTggMy43NmEzIDMgMCAwIDAgMCA0LjIxOWwxMS42NDYgMTEuNzhhMyAzIDAgMCAwIDQuMjc0LS4wMDhsMTguNjg0LTE5LjAzOGEzIDMgMCAwIDAtLjAwOC00LjIxbC0zLjcxMy0zLjc1NmEzIDMgMCAwIDAtNC4yNDItLjAyNG0tNTYuNjU3IDAtLjAzNi4wMzYtMTAuNjg1IDEwLjkyOWEzIDMgMCAwIDEtNC4yNDIuMDQ4bC0uMDM3LS4wMzYtMy42NTctMy43YTMgMyAwIDAgMC00LjI2NyAwbC0zLjcxNyAzLjc2YTMgMyAwIDAgMCAwIDQuMjE5bDExLjY0NSAxMS43OGEzIDMgMCAwIDAgNC4yNDMuMDI0bC4wMzItLjAzMiAxOC42ODQtMTkuMDM4YTMgMyAwIDAgMC0uMDA4LTQuMjFsLTMuNzEzLTMuNzU2YTMgMyAwIDAgMC00LjI0Mi0uMDI0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuOTQ5LjMxNGExLjkyIDEuOTIgMCAwIDEgMi4xMDIgMGw5LjMzMyA2LjExOGMuNTQxLjM1NC44NjYuOTU3Ljg2NiAxLjYwNHY3LjkyOGMwIC42NDctLjMyNiAxLjI1LS44NjYgMS42MDRsLTkuMzMzIDYuMTE4YTEuOTIgMS45MiAwIDAgMS0yLjEwMiAwbC05LjMzMy02LjExOGExLjkyIDEuOTIgMCAwIDEtLjg2Ni0xLjYwNFY4LjAzNmMwLS42NDcuMzI2LTEuMjUuODY2LTEuNjA0ek0xMi43NSA3LjV2Ljc1aC02QS43NS43NSAwIDAgMCA2IDl2M2gtLjVhLjI1LjI1IDAgMCAwLS4yNS4yNXYyLjVjMCAuMTM4LjExMi4yNS4yNS4yNUg2djEuNWMwIC40MTUuMzM2Ljc1Ljc1Ljc1aDEwLjVhLjc1Ljc1IDAgMCAwIC43NS0uNzVWMTVoLjVhLjI1LjI1IDAgMCAwIC4yNS0uMjV2LTIuNWEuMjUuMjUgMCAwIDAtLjI1LS4yNUgxOFY5YS43NS43NSAwIDAgMC0uNzUtLjc1SDEzLjVWNS41YS4yNS4yNSAwIDAgMC0uMjUtLjI1SDExLjVhLjI1LjI1IDAgMCAwLS4yNS4yNXYxLjc1YzAgLjEzOC4xMTIuMjUuMjUuMjV6bTMuMjg2IDUuMDg5LTEuNTcyIDEuNTcyYS4zMDMuMzAzIDAgMCAxLS40MjggMGwtLjk0Ny0uOTQ3YS4zMDMuMzAzIDAgMCAxIDAtLjQyOGwuMzIyLS4zMjJhLjMwMy4zMDMgMCAwIDEgLjQyOCAwbC40MS40MTEgMS4wMzctMS4wMzZhLjMwMy4zMDMgMCAwIDEgLjQyOCAwbC4zMjIuMzIyYS4zMDMuMzAzIDAgMCAxIDAgLjQyOE05LjQ2NCAxNC4xNmEuMzAzLjMwMyAwIDAgMS0uNDI4IDBsLS45NDgtLjk0N2EuMy4zIDAgMCAxIDAtLjQyOGwuMzIzLS4zMjJhLjMwMy4zMDMgMCAwIDEgLjQyNyAwbC40MTIuNDExIDEuMDM2LTEuMDM3YS4zMDMuMzAzIDAgMCAxIC40MjcgMGwuMzIzLjMyMmEuMzAzLjMwMyAwIDAgMSAwIC40Mjh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DependabotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dependabot, brand colour #025E8C. */
export function DependabotLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dependabot", style, ...props }: DependabotLogoProps) {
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

export default DependabotLogo;
