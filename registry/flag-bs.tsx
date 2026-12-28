// Flag of Bahamas, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJzLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tMTIgMGg2NDB2NDgwSC0xMnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcGF0aD0idXJsKCNicy1hKSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTIpIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNOTY4LjUgNDgwaC05NzlWMS44aDk3OXoiLz48cGF0aCBmaWxsPSIjZmZlOTAwIiBkPSJNOTY4LjUgMzQ0LjVoLTk3OVYxNDMuM2g5Nzl6Ii8+PHBhdGggZmlsbD0iIzA4Y2VkNiIgZD0iTTk2OC41IDQ4MGgtOTc5VjMyMC42aDk3OXptMC0zMTguN2gtOTc5VjJoOTc5eiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik0tMTEgMGMyLjMgMCAzOTEuOCAyMzYuOCAzOTEuOCAyMzYuOEwtMTIgNDc5LjJ6Ii8+PC9nPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImJzLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNNTYuNiAyNi40SDUzN3Y0ODAuM0g1Ni42eiIvPjwvY2xpcFBhdGg+PC9kZWZzPjxnIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1wYXRoPSJ1cmwoI2JzLXNxdWFyZS1hKSIgdHJhbnNmb3JtPSJtYXRyaXgoMS4wNjYgMCAwIDEuMDY3IC02MC40IC0yOC4xKSI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTk5MCA1MDYuMkg5LjRWMjcuNkg5OTB6Ii8+PHBhdGggZmlsbD0iI2ZmZTkwMCIgZD0iTTk5MCAzNzAuNkg5LjRWMTY5LjJIOTkweiIvPjxwYXRoIGZpbGw9IiMwOGNlZDYiIGQ9Ik05OTAgNTA2LjJIOS40VjM0Ni43SDk5MHptMC0zMTlIOS40VjI3LjlIOTkweiIvPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Ik05IDI1LjljMi4xIDAgMzkyLjMgMjM3IDM5Mi4zIDIzN0w3LjggNTA1LjN6Ii8+PC9nPjwvc3ZnPgo=";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iYnMtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNicy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzOGFmMyIgZD0iTTAgMGg1MTJ2MTY3bC0zNy40IDg5IDM3LjQgODl2MTY3SDBsNDkuNi0yNTJ6Ii8+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTEwOC4zIDE2N0g1MTJ2MTc4SDEwOC4zeiIvPjxwYXRoIGZpbGw9IiMzMzMiIGQ9Ik0wIDB2NTEybDI1Ni0yNTZ6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagBsProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Bahamas. */
export function FlagBs({ height = 24, variant = "icon", alt = "Bahamas", style, ...props }: FlagBsProps) {
  return (
    <img
      src={variant === "round" ? round : variant === "square" ? square : icon}
      width={variant === "icon" ? Math.round((height * 4) / 3) : height}
      height={height}
      alt={alt}
      draggable={false}
      style={style}
      {...props}
    />
  );
}

export default FlagBs;
