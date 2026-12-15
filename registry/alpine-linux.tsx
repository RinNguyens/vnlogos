// Alpine Linux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwZDU5N2YiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYgMS42IDAgMTJsNiAxMC40aDEyTDI0IDEyIDE4IDEuNnptMy45NyA1LjUyIDIuNjkgMi43OCAxLjYgMS42IDIuNDEgMi4zNnEtLjMuMi0uNTYuMzRsLS41LjIyLS40Mi4xcS0uMi4wNC0uMzYuMDQtLjIgMC0uMzQtLjAzbC0uMjQtLjA3LS4yLS4xMi0xLjA2LTEuMDktMy4wNC0zLjA0LTEuMSAxLjA1LTMuMDcgMy4wOC0uMi4xLS4yNC4wOC0uMzQuMDNxLS4xNiAwLS4zNS0uMDNsLS40My0uMTEtLjUtLjIyYTUgNSAwIDAgMS0uNTYtLjM0em00LjcxLjc5IDQuNTggNC42IDEuMzkgMS4zNWE1IDUgMCAwIDEtLjU3LjM0bC0uNS4yMi0uNDIuMXEtLjIuMDQtLjM2LjA0LS4yIDAtLjMzLS4wM2ExIDEgMCAwIDEtLjM5LS4xNWwtLjA1LS4wNC0xLjI0LTEuMjItMi4xLTIuMS0uMzQuMzMtMS41Ni0xLjU1em0tNS45NiA0LjEydjIuNTJsLS4zNi0uMDMtLjQyLS4xMi0uNDktLjIxYTUgNSAwIDAgMS0uNTUtLjM0eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwZTYzOGQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYgMS42IDAgMTJsNiAxMC40aDEyTDI0IDEyIDE4IDEuNnptMy45NyA1LjUyIDIuNjkgMi43OCAxLjYgMS42IDIuNDEgMi4zNnEtLjMuMi0uNTYuMzRsLS41LjIyLS40Mi4xcS0uMi4wNC0uMzYuMDQtLjIgMC0uMzQtLjAzbC0uMjQtLjA3LS4yLS4xMi0xLjA2LTEuMDktMy4wNC0zLjA0LTEuMSAxLjA1LTMuMDcgMy4wOC0uMi4xLS4yNC4wOC0uMzQuMDNxLS4xNiAwLS4zNS0uMDNsLS40My0uMTEtLjUtLjIyYTUgNSAwIDAgMS0uNTYtLjM0em00LjcxLjc5IDQuNTggNC42IDEuMzkgMS4zNWE1IDUgMCAwIDEtLjU3LjM0bC0uNS4yMi0uNDIuMXEtLjIuMDQtLjM2LjA0LS4yIDAtLjMzLS4wM2ExIDEgMCAwIDEtLjM5LS4xNWwtLjA1LS4wNC0xLjI0LTEuMjItMi4xLTIuMS0uMzQuMzMtMS41Ni0xLjU1em0tNS45NiA0LjEydjIuNTJsLS4zNi0uMDMtLjQyLS4xMi0uNDktLjIxYTUgNSAwIDAgMS0uNTUtLjM0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNiAxLjYgMCAxMmw2IDEwLjRoMTJMMjQgMTIgMTggMS42em0zLjk3IDUuNTIgMi42OSAyLjc4IDEuNiAxLjYgMi40MSAyLjM2cS0uMy4yLS41Ni4zNGwtLjUuMjItLjQyLjFxLS4yLjA0LS4zNi4wNC0uMiAwLS4zNC0uMDNsLS4yNC0uMDctLjItLjEyLTEuMDYtMS4wOS0zLjA0LTMuMDQtMS4xIDEuMDUtMy4wNyAzLjA4LS4yLjEtLjI0LjA4LS4zNC4wM3EtLjE2IDAtLjM1LS4wM2wtLjQzLS4xMS0uNS0uMjJhNSA1IDAgMCAxLS41Ni0uMzR6bTQuNzEuNzkgNC41OCA0LjYgMS4zOSAxLjM1YTUgNSAwIDAgMS0uNTcuMzRsLS41LjIyLS40Mi4xcS0uMi4wNC0uMzYuMDQtLjIgMC0uMzMtLjAzYTEgMSAwIDAgMS0uMzktLjE1bC0uMDUtLjA0LTEuMjQtMS4yMi0yLjEtMi4xLS4zNC4zMy0xLjU2LTEuNTV6bS01Ljk2IDQuMTJ2Mi41MmwtLjM2LS4wMy0uNDItLjEyLS40OS0uMjFhNSA1IDAgMCAxLS41NS0uMzR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AlpineLinuxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Alpine Linux, brand colour #0D597F. */
export function AlpineLinuxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Alpine Linux", style, ...props }: AlpineLinuxLogoProps) {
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

export default AlpineLinuxLogo;
