// Based logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJhc2VkLW9uZS1jIj48Y2lyY2xlIGN4PSIxMjUuMDAiIGN5PSIxMjUuMDAiIHI9IjEyNS4wMCIvPjwvY2xpcFBhdGg+PC9kZWZzPjxjaXJjbGUgY3g9IjEyNS4wMCIgY3k9IjEyNS4wMCIgcj0iMTI1LjAwIiBmaWxsPSIjRkY2OTQwIi8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjcuNzQ4MyA1OS45MTEyKSBzY2FsZSgwLjUwMDAxNSkiPjxnIGZpbGw9Im5vbmUiPgo8cGF0aCBkPSJNMjI4Ljk5NCA4Mi4yMDg1QzIyOC45OTQgMTAwLjE1MiAyMjMuMjU1IDExNi43NTkgMjEzLjUzMyAxMzAuMjY2QzE5OC42NDIgMTA5LjU3NSAxNzQuMzc3IDk2LjExNDUgMTQ2Ljk3OCA5Ni4xMTQ1QzExMS4wOTggOTYuMTE0NSA3OC4yMDUzIDEwOC45MyA1Mi42MTggMTMwLjI2NkMxOC41NDQ5IDk5LjMyNDIgMy40NzcwNyA3MS41MzYxIDAuMDU2NDExNCAyMy42ODIxQy0wLjg3NjIzMiAxMC42MzQ3IDkuODgxODUgMCAyMi45NjI1IDBMMTQ2Ljk3MiAwQzE2OS42MTkgMCAxOTAuMTI4IDkuMjA1OTggMjA0Ljk3NCAyNC4wODI5QzIxOS44MDcgMzguOTQ4NCAyMjguOTk0IDU5LjUxMzMgMjI4Ljk5NCA4Mi4yMDg1WiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTIyOC45OTQgMTc4LjMyM0MyMjguOTk0IDE2MC4zNzkgMjIzLjI1NSAxNDMuNzcyIDIxMy41MzMgMTMwLjI2NkMxOTguNjQyIDE1MC45NTYgMTc0LjM3NyAxNjQuNDE3IDE0Ni45NzggMTY0LjQxN0MxMTEuMDk4IDE2NC40MTcgNzguMjA1MyAxNTEuNjAyIDUyLjYxOCAxMzAuMjY2QzE4LjU0NDkgMTYxLjIwNyAzLjQ3NzA3IDE4OC45OTUgMC4wNTY0MTE0IDIzNi44NDlDLTAuODc2MjMyIDI0OS44OTcgOS44ODE4NSAyNjAuNTMxIDIyLjk2MjUgMjYwLjUzMUgxNDYuOTcyQzE2OS42MTkgMjYwLjUzMSAxOTAuMTI4IDI1MS4zMjYgMjA0Ljk3NCAyMzYuNDQ5QzIxOS44MDcgMjIxLjU4MyAyMjguOTk0IDIwMS4wMTggMjI4Ljk5NCAxNzguMzIzWiIgZmlsbD0id2hpdGUiIGZpbGwtb3BhY2l0eT0iMC42Ii8+CjwvZz48L2c+PC9zdmc+Cg==";

export type BasedOneLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Based, brand colour #FF6940. */
export function BasedOneLogo({ size = 48, alt = "Based", style, ...props }: BasedOneLogoProps) {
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

export default BasedOneLogo;
