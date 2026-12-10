// OBS Studio logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzMDJlMzEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDI0QzUuMzgzIDI0IDAgMTguNjE3IDAgMTJTNS4zODMgMCAxMiAwczEyIDUuMzgzIDEyIDEyLTUuMzgzIDEyLTEyIDEybTAtMjIuODkxQzUuOTk1IDEuMTA5IDEuMTEgNS45OTUgMS4xMSAxMlM1Ljk5NSAyMi44OSAxMiAyMi44OSAyMi44OSAxOC4wMDUgMjIuODkgMTIgMTguMDA1IDEuMTA5IDEyIDEuMTA5TTYuMTgyIDUuOTljLjM1Mi0xLjY5OCAxLjUwMy0zLjIyOSAzLjA1LTMuOTk2LS4yNjkuMjczLS41OTUuNDgzLS44NDQuNzgtMS4wMiAxLjEtMS40OCAyLjY5Mi0xLjE5OSA0LjE1Ni4zNTUgMi4yMzUgMi40NTUgNC4wNiA0LjczMiA0LjAyOCAxLjc2NS4wNzkgMy40ODUtLjkzNyA0LjM0OC0yLjQ2OCAxLjg0OC4wNjMgMy42NDUgMS4wMTcgNC43IDIuNTQ4LjU0Ljc5OS45NjIgMS43MzYuOTkxIDIuNzExLS4zNDItMS4yOTUtMS4yMDItMi40NDYtMi4zNzUtMy4wOTVhNC45IDQuOSAwIDAgMC0zLjc3Mi0uNDI1Yy0xLjU2LjQ0OC0yLjg0OSAxLjcyMy0zLjI5MyAzLjI5My0uMzc3IDEuMjUtLjIxNiAyLjYyOC4zNzcgMy43NzItLjgyNSAxLjQyOS0yLjMxNSAyLjQ0OS0zLjkzMiAyLjc1Ni0xLjI0NC4yNjEtMi41NTEuMDU5LTMuNzA5LS40NjQgMS4wMzYuMzAyIDIuMTYxLjM1NSAzLjE5MS0uMDExYTQuOTEgNC45MSAwIDAgMCAzLjAyNC0yLjkzNWMuNTU2LTEuNDkuMzQ1LTMuMjYxLS41OTEtNC41NC0uNy0xLjAwNy0xLjgwMy0xLjcxNy0zLjAwMi0xLjk2OS0uMzgtLjA2OC0uNzY0LS4wOTgtMS4xNDgtLjEzNC0uNjExLTEuMjMxLS44MzQtMi42Ni0uNTI4LTMuOTk2eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDI0QzUuMzgzIDI0IDAgMTguNjE3IDAgMTJTNS4zODMgMCAxMiAwczEyIDUuMzgzIDEyIDEyLTUuMzgzIDEyLTEyIDEybTAtMjIuODkxQzUuOTk1IDEuMTA5IDEuMTEgNS45OTUgMS4xMSAxMlM1Ljk5NSAyMi44OSAxMiAyMi44OSAyMi44OSAxOC4wMDUgMjIuODkgMTIgMTguMDA1IDEuMTA5IDEyIDEuMTA5TTYuMTgyIDUuOTljLjM1Mi0xLjY5OCAxLjUwMy0zLjIyOSAzLjA1LTMuOTk2LS4yNjkuMjczLS41OTUuNDgzLS44NDQuNzgtMS4wMiAxLjEtMS40OCAyLjY5Mi0xLjE5OSA0LjE1Ni4zNTUgMi4yMzUgMi40NTUgNC4wNiA0LjczMiA0LjAyOCAxLjc2NS4wNzkgMy40ODUtLjkzNyA0LjM0OC0yLjQ2OCAxLjg0OC4wNjMgMy42NDUgMS4wMTcgNC43IDIuNTQ4LjU0Ljc5OS45NjIgMS43MzYuOTkxIDIuNzExLS4zNDItMS4yOTUtMS4yMDItMi40NDYtMi4zNzUtMy4wOTVhNC45IDQuOSAwIDAgMC0zLjc3Mi0uNDI1Yy0xLjU2LjQ0OC0yLjg0OSAxLjcyMy0zLjI5MyAzLjI5My0uMzc3IDEuMjUtLjIxNiAyLjYyOC4zNzcgMy43NzItLjgyNSAxLjQyOS0yLjMxNSAyLjQ0OS0zLjkzMiAyLjc1Ni0xLjI0NC4yNjEtMi41NTEuMDU5LTMuNzA5LS40NjQgMS4wMzYuMzAyIDIuMTYxLjM1NSAzLjE5MS0uMDExYTQuOTEgNC45MSAwIDAgMCAzLjAyNC0yLjkzNWMuNTU2LTEuNDkuMzQ1LTMuMjYxLS41OTEtNC41NC0uNy0xLjAwNy0xLjgwMy0xLjcxNy0zLjAwMi0xLjk2OS0uMzgtLjA2OC0uNzY0LS4wOTgtMS4xNDgtLjEzNC0uNjExLTEuMjMxLS44MzQtMi42Ni0uNTI4LTMuOTk2eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMjRDNS4zODMgMjQgMCAxOC42MTcgMCAxMlM1LjM4MyAwIDEyIDBzMTIgNS4zODMgMTIgMTItNS4zODMgMTItMTIgMTJtMC0yMi44OTFDNS45OTUgMS4xMDkgMS4xMSA1Ljk5NSAxLjExIDEyUzUuOTk1IDIyLjg5IDEyIDIyLjg5IDIyLjg5IDE4LjAwNSAyMi44OSAxMiAxOC4wMDUgMS4xMDkgMTIgMS4xMDlNNi4xODIgNS45OWMuMzUyLTEuNjk4IDEuNTAzLTMuMjI5IDMuMDUtMy45OTYtLjI2OS4yNzMtLjU5NS40ODMtLjg0NC43OC0xLjAyIDEuMS0xLjQ4IDIuNjkyLTEuMTk5IDQuMTU2LjM1NSAyLjIzNSAyLjQ1NSA0LjA2IDQuNzMyIDQuMDI4IDEuNzY1LjA3OSAzLjQ4NS0uOTM3IDQuMzQ4LTIuNDY4IDEuODQ4LjA2MyAzLjY0NSAxLjAxNyA0LjcgMi41NDguNTQuNzk5Ljk2MiAxLjczNi45OTEgMi43MTEtLjM0Mi0xLjI5NS0xLjIwMi0yLjQ0Ni0yLjM3NS0zLjA5NWE0LjkgNC45IDAgMCAwLTMuNzcyLS40MjVjLTEuNTYuNDQ4LTIuODQ5IDEuNzIzLTMuMjkzIDMuMjkzLS4zNzcgMS4yNS0uMjE2IDIuNjI4LjM3NyAzLjc3Mi0uODI1IDEuNDI5LTIuMzE1IDIuNDQ5LTMuOTMyIDIuNzU2LTEuMjQ0LjI2MS0yLjU1MS4wNTktMy43MDktLjQ2NCAxLjAzNi4zMDIgMi4xNjEuMzU1IDMuMTkxLS4wMTFhNC45MSA0LjkxIDAgMCAwIDMuMDI0LTIuOTM1Yy41NTYtMS40OS4zNDUtMy4yNjEtLjU5MS00LjU0LS43LTEuMDA3LTEuODAzLTEuNzE3LTMuMDAyLTEuOTY5LS4zOC0uMDY4LS43NjQtLjA5OC0xLjE0OC0uMTM0LS42MTEtMS4yMzEtLjgzNC0yLjY2LS41MjgtMy45OTZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ObsstudioLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** OBS Studio, brand colour #302E31. */
export function ObsstudioLogo({ size = 48, variant = "icon", color = "currentColor", alt = "OBS Studio", style, ...props }: ObsstudioLogoProps) {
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

export default ObsstudioLogo;
