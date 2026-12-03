// Alpine Linux logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwZDU5N2YiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuOTk4IDEuNjA3IDAgMTJsNS45OTggMTAuMzkzaDEyLjAwNEwyNCAxMiAxOC4wMDIgMS42MDd6TTkuOTY1IDcuMTIgMTIuNjYgOS45bDEuNTk4IDEuNTk1LjAwMi0uMDAyIDIuNDEgMi4zNjNxLS4yOTkuMjA4LS41NjMuMzQ0YTQgNCAwIDAgMS0uNDk2LjIxNyAzIDMgMCAwIDEtLjQyNS4xMTFxLS4xOTYuMDM0LS4zNTguMDM0LS4xOTQtLjAwMi0uMzM4LS4wMzRhMS4zIDEuMyAwIDAgMS0uMjQtLjA3MiAxIDEgMCAwIDEtLjItLjExM2wtMS4wNjItMS4wOTItMy4wMzktMy4wNDEtMS4xIDEuMDUzLTMuMDcgMy4wNzJhMSAxIDAgMCAxLS4yLjExMSAxLjMgMS4zIDAgMCAxLS4yMzcuMDczIDEuNyAxLjcgMCAwIDEtLjMzOC4wMzNxLS4xNjIuMDAxLS4zNTgtLjAzMWEzIDMgMCAwIDEtLjQyNS0uMTE0IDQgNCAwIDAgMS0uNDk2LS4yMTcgNSA1IDAgMCAxLS41NjMtLjM0M3ptNC43Mi43ODUgNC41NzkgNC41OTggMS4zODIgMS4zNTNhNSA1IDAgMCAxLS41NjQuMzQ0IDQgNCAwIDAgMS0uNDk0LjIxNyAzIDMgMCAwIDEtLjQyNi4xMTFxLS4xOTYuMDM0LS4zNi4wMzQtLjE5My0uMDAyLS4zMzctLjAzNGExLjMgMS4zIDAgMCAxLS4zODUtLjE0Ni4yLjIgMCAwIDEtLjA1My0uMDRsLTEuMjMyLTEuMjE4LTIuMTExLTIuMTExLS4zMzQuMzM0TDEyLjc5IDkuOGwxLjg5Ni0xLjg5N3ptLTUuOTY2IDQuMTJ2Mi41MjlhMiAyIDAgMCAxLS4zNTYtLjAzNSAzIDMgMCAwIDEtLjQyMi0uMTE2IDQgNCAwIDAgMS0uNDg4LS4yMTQgNSA1IDAgMCAxLS41NTUtLjM0bDEuODItMS44MjVaIi8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwZTYzOGQiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTUuOTk4IDEuNjA3IDAgMTJsNS45OTggMTAuMzkzaDEyLjAwNEwyNCAxMiAxOC4wMDIgMS42MDd6TTkuOTY1IDcuMTIgMTIuNjYgOS45bDEuNTk4IDEuNTk1LjAwMi0uMDAyIDIuNDEgMi4zNjNxLS4yOTkuMjA4LS41NjMuMzQ0YTQgNCAwIDAgMS0uNDk2LjIxNyAzIDMgMCAwIDEtLjQyNS4xMTFxLS4xOTYuMDM0LS4zNTguMDM0LS4xOTQtLjAwMi0uMzM4LS4wMzRhMS4zIDEuMyAwIDAgMS0uMjQtLjA3MiAxIDEgMCAwIDEtLjItLjExM2wtMS4wNjItMS4wOTItMy4wMzktMy4wNDEtMS4xIDEuMDUzLTMuMDcgMy4wNzJhMSAxIDAgMCAxLS4yLjExMSAxLjMgMS4zIDAgMCAxLS4yMzcuMDczIDEuNyAxLjcgMCAwIDEtLjMzOC4wMzNxLS4xNjIuMDAxLS4zNTgtLjAzMWEzIDMgMCAwIDEtLjQyNS0uMTE0IDQgNCAwIDAgMS0uNDk2LS4yMTcgNSA1IDAgMCAxLS41NjMtLjM0M3ptNC43Mi43ODUgNC41NzkgNC41OTggMS4zODIgMS4zNTNhNSA1IDAgMCAxLS41NjQuMzQ0IDQgNCAwIDAgMS0uNDk0LjIxNyAzIDMgMCAwIDEtLjQyNi4xMTFxLS4xOTYuMDM0LS4zNi4wMzQtLjE5My0uMDAyLS4zMzctLjAzNGExLjMgMS4zIDAgMCAxLS4zODUtLjE0Ni4yLjIgMCAwIDEtLjA1My0uMDRsLTEuMjMyLTEuMjE4LTIuMTExLTIuMTExLS4zMzQuMzM0TDEyLjc5IDkuOGwxLjg5Ni0xLjg5N3ptLTUuOTY2IDQuMTJ2Mi41MjlhMiAyIDAgMCAxLS4zNTYtLjAzNSAzIDMgMCAwIDEtLjQyMi0uMTE2IDQgNCAwIDAgMS0uNDg4LS4yMTQgNSA1IDAgMCAxLS41NTUtLjM0bDEuODItMS44MjVaIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNS45OTggMS42MDcgMCAxMmw1Ljk5OCAxMC4zOTNoMTIuMDA0TDI0IDEyIDE4LjAwMiAxLjYwN3pNOS45NjUgNy4xMiAxMi42NiA5LjlsMS41OTggMS41OTUuMDAyLS4wMDIgMi40MSAyLjM2M3EtLjI5OS4yMDgtLjU2My4zNDRhNCA0IDAgMCAxLS40OTYuMjE3IDMgMyAwIDAgMS0uNDI1LjExMXEtLjE5Ni4wMzQtLjM1OC4wMzQtLjE5NC0uMDAyLS4zMzgtLjAzNGExLjMgMS4zIDAgMCAxLS4yNC0uMDcyIDEgMSAwIDAgMS0uMi0uMTEzbC0xLjA2Mi0xLjA5Mi0zLjAzOS0zLjA0MS0xLjEgMS4wNTMtMy4wNyAzLjA3MmExIDEgMCAwIDEtLjIuMTExIDEuMyAxLjMgMCAwIDEtLjIzNy4wNzMgMS43IDEuNyAwIDAgMS0uMzM4LjAzM3EtLjE2Mi4wMDEtLjM1OC0uMDMxYTMgMyAwIDAgMS0uNDI1LS4xMTQgNCA0IDAgMCAxLS40OTYtLjIxNyA1IDUgMCAwIDEtLjU2My0uMzQzem00LjcyLjc4NSA0LjU3OSA0LjU5OCAxLjM4MiAxLjM1M2E1IDUgMCAwIDEtLjU2NC4zNDQgNCA0IDAgMCAxLS40OTQuMjE3IDMgMyAwIDAgMS0uNDI2LjExMXEtLjE5Ni4wMzQtLjM2LjAzNC0uMTkzLS4wMDItLjMzNy0uMDM0YTEuMyAxLjMgMCAwIDEtLjM4NS0uMTQ2LjIuMiAwIDAgMS0uMDUzLS4wNGwtMS4yMzItMS4yMTgtMi4xMTEtMi4xMTEtLjMzNC4zMzRMMTIuNzkgOS44bDEuODk2LTEuODk3em0tNS45NjYgNC4xMnYyLjUyOWEyIDIgMCAwIDEtLjM1Ni0uMDM1IDMgMyAwIDAgMS0uNDIyLS4xMTYgNCA0IDAgMCAxLS40ODgtLjIxNCA1IDUgMCAwIDEtLjU1NS0uMzRsMS44Mi0xLjgyNVoiLz48L3N2Zz4K\") center / contain no-repeat";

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
