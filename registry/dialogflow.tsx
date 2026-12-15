// Dialogflow logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAzMjYiPjxkZWZzPjxwYXRoIGlkPSJkaWFsb2dmbG93LWEiIGQ9Im0yNDQuOCA2NC40LTEwNS43LTYxYTIyIDIyIDAgMCAwLTIyLjIgMEwxMSA2NC40QTIyIDIyIDAgMCAwIDAgODMuN3YxMjIuMUEyMiAyMiAwIDAgMCAxMSAyMjVsNTMgMzAuNlYzMThhNi43IDYuNyAwIDAgMCAxMCA1LjdsMTcxLTk4LjZhMjIgMjIgMCAwIDAgMTEtMTkuMlY4My42YTIyIDIyIDAgMCAwLTExLjItMTkuMiIvPjwvZGVmcz48bWFzayBpZD0iZGlhbG9nZmxvdy1iIiBmaWxsPSIjZmZmIj48dXNlIHhsaW5rOmhyZWY9IiNkaWFsb2dmbG93LWEiLz48L21hc2s+PHBhdGggZmlsbD0iI2VmNmMwMCIgZD0ibTI1NS45IDcwLjktMTI4IDczLjhMMCA3MXYxNDcuN2w2NCAzN3Y3My44bDE5MS45LTExMC44eiIgbWFzaz0idXJsKCNkaWFsb2dmbG93LWIpIi8+PHBhdGggZmlsbD0iI2ZmOTgwMCIgZD0iTTEyOCAxNDQuNyAwIDcxIDEyOC0zbDEyNy45IDczLjl6IiBtYXNrPSJ1cmwoI2RpYWxvZ2Zsb3ctYikiLz48cGF0aCBmaWxsPSIjZmY5ODAwIiBkPSJNMTI1LjcgMTQyLjUuOCA3MC40bC0uOC41IDEyOCA3My44TDI1NS45IDcxbC0zLTEuOHoiIG1hc2s9InVybCgjZGlhbG9nZmxvdy1iKSIvPjxwYXRoIGZpbGw9IiNmZjk4MDAiIGQ9Ik0xMjggMTQ1Ljd2LTFMLjggNzEuM2wtLjguNXoiIG1hc2s9InVybCgjZGlhbG9nZmxvdy1iKSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiBmaWxsPSIjZmZmIiBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJ4TWlkWU1pZCIgdmlld0JveD0iMCAwIDI1NiAzMjYiPjxkZWZzPjxwYXRoIGlkPSJkaWFsb2dmbG93LWEiIGQ9Im0yNDQuOCA2NC40LTEwNS43LTYxYTIyIDIyIDAgMCAwLTIyLjIgMEwxMSA2NC40QTIyIDIyIDAgMCAwIDAgODMuN3YxMjIuMUEyMiAyMiAwIDAgMCAxMSAyMjVsNTMgMzAuNlYzMThhNi43IDYuNyAwIDAgMCAxMCA1LjdsMTcxLTk4LjZhMjIgMjIgMCAwIDAgMTEtMTkuMlY4My42YTIyIDIyIDAgMCAwLTExLjItMTkuMiIvPjwvZGVmcz48bWFzayBpZD0iZGlhbG9nZmxvdy1iIiBmaWxsPSIjZmZmIj48dXNlIHhsaW5rOmhyZWY9IiNkaWFsb2dmbG93LWEiLz48L21hc2s+PHBhdGggZmlsbD0iI2VmNmMwMCIgZD0ibTI1NS45IDcwLjktMTI4IDczLjhMMCA3MXYxNDcuN2w2NCAzN3Y3My44bDE5MS45LTExMC44eiIgbWFzaz0idXJsKCNkaWFsb2dmbG93LWIpIi8+PHBhdGggZmlsbD0iI2ZmOTgwMCIgZD0iTTEyOCAxNDQuNyAwIDcxIDEyOC0zbDEyNy45IDczLjl6IiBtYXNrPSJ1cmwoI2RpYWxvZ2Zsb3ctYikiLz48cGF0aCBmaWxsPSIjZmY5ODAwIiBkPSJNMTI1LjcgMTQyLjUuOCA3MC40bC0uOC41IDEyOCA3My44TDI1NS45IDcxbC0zLTEuOHoiIG1hc2s9InVybCgjZGlhbG9nZmxvdy1iKSIvPjxwYXRoIGZpbGw9IiNmZjk4MDAiIGQ9Ik0xMjggMTQ1Ljd2LTFMLjggNzEuM2wtLjguNXoiIG1hc2s9InVybCgjZGlhbG9nZmxvdy1iKSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMGExLjYgMS42IDAgMCAwLS44Mi4yMkwzLjM0IDQuNzRhMiAyIDAgMCAwLS41My41bDkuMTMgNS4yOCA5LjIyLTUuMzJhMiAyIDAgMCAwLS41MS0uNDZMMTIuODIuMjJBMS42IDEuNiAwIDAgMCAxMiAwbTkuMzMgNS41LTkuMzggNS40Mi05LjMtNS4zN2EyIDIgMCAwIDAtLjEzLjYxdjkuMDVhMS42IDEuNiAwIDAgMCAuODIgMS40MmwzLjkyIDIuMjZ2NC42MmEuNS41IDAgMCAwIC43NC40MmwxMi42Ni03LjNhMS42IDEuNiAwIDAgMCAuODEtMS40MlY2LjE2YTIgMiAwIDAgMC0uMTQtLjY2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DialogflowLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dialogflow, brand colour #FF9800. */
export function DialogflowLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dialogflow", style, ...props }: DialogflowLogoProps) {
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

export default DialogflowLogo;
