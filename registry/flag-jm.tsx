// Flag of Jamaica, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Im0wIDAgMzIwIDI0MEwwIDQ4MHptNjQwIDBMMzIwIDI0MGwzMjAgMjQweiIvPjxwYXRoIGZpbGw9IiMwOTAiIGQ9Im0wIDAgMzIwIDI0MEw2NDAgMHptMCA0ODAgMzIwLTI0MCAzMjAgMjQweiIvPjxwYXRoIGZpbGw9IiNmYzAiIGQ9Ik02NDAgMGgtNTkuNkwwIDQzNS4zVjQ4MGg1OS42TDY0MCA0NC43eiIvPjxwYXRoIGZpbGw9IiNmYzAiIGQ9Ik0wIDB2NDQuN0w1ODAuNCA0ODBINjQwdi00NC43TDU5LjYgMHoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMDAwMDEiIGQ9Im0wIDAgMjU2IDI1NkwwIDUxMnptNTEyIDBMMjU2IDI1NmwyNTYgMjU2eiIvPjxwYXRoIGZpbGw9IiMwOTAiIGQ9Im0wIDAgMjU2IDI1Nkw1MTIgMHptMCA1MTIgMjU2LTI1NiAyNTYgMjU2eiIvPjxwYXRoIGZpbGw9IiNmYzAiIGQ9Ik01MTIgMGgtNDcuN0wwIDQ2NC4zVjUxMmg0Ny43TDUxMiA0Ny43eiIvPjxwYXRoIGZpbGw9IiNmYzAiIGQ9Ik0wIDB2NDcuN0w0NjQuMyA1MTJINTEydi00Ny43TDQ3LjcgMHoiLz48L2c+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iam0tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNqbS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzMzMyIgZD0iTTIzLjMgNDg4LjYgMCA0NjVWNDcuMWwyMy40LTIzLjcgNDY0IDQ2NCAyNC42LTIyLjZWNDcuMWwtMjQuNS0yMi43eiIvPjxwYXRoIGZpbGw9IiM2ZGE1NDQiIGQ9Ik0yMy4zIDIzLjMgNDcuMSAwaDQxNy43bDIzLjggMjMuNC00NjQgNDY0TDQ3IDUxMmg0MThsMjIuNi0yNC41eiIvPjxwYXRoIGZpbGw9IiNmZmRhNDQiIGQ9Ik0wIDB2NDcuMUwyMDguOCAyNTYgMCA0NjQuOVY1MTJoNDcuMUwyNTYgMzAzLjIgNDY0LjkgNTEySDUxMnYtNDdMMzAzLjEgMjU2IDUxMiA0Ny4yVjBoLTQ3LjJMMjU2IDIwOC45IDQ3IDB6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagJmProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Jamaica. */
export function FlagJm({ height = 24, variant = "icon", alt = "Jamaica", style, ...props }: FlagJmProps) {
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

export default FlagJm;
