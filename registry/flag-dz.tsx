// Flag of Algeria, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMzIwIDBoMzIwdjQ4MEgzMjB6Ii8+PHBhdGggZmlsbD0iIzAwNjIzMyIgZD0iTTAgMGgzMjB2NDgwSDB6Ii8+PHBhdGggZmlsbD0iI2QyMTAzNCIgZD0iTTQyNCAxODBhMTIwIDEyMCAwIDEgMCAwIDEyMCA5NiA5NiAwIDEgMSAwLTEyMG00IDYwLTEwOC0zNS4yIDY3LjIgOTJWMTgzLjJsLTY3LjIgOTJ6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjU2IDBoMjU2djUxMkgyNTZ6Ii8+PHBhdGggZmlsbD0iIzAwNjIzMyIgZD0iTTAgMGgyNTZ2NTEySDB6Ii8+PHBhdGggZmlsbD0iI2QyMTAzNCIgZD0iTTM2NyAxOTJhMTI4IDEyOCAwIDEgMCAwIDEyOCAxMDIuNCAxMDIuNCAwIDEgMSAwLTEyOG00LjIgNjRMMjU2IDIxOC40bDcxLjcgOTguMlYxOTUuNEwyNTYgMjkzLjZ6Ii8+PC9zdmc+Cg==";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZHotcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNkei1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzQ5NmUyZCIgZD0iTTAgMGgyNTZsMzIgMjU2LTMyIDI1NkgwWiIvPjxwYXRoIGZpbGw9IiNlZWUiIGQ9Ik0yNTYgMGgyNTZ2NTEySDI1NnoiLz48cGF0aCBmaWxsPSIjZDgwMDI3IiBkPSJNMjQ1IDE2N2E4OSA4OSAwIDEgMCA2NyAxNTMgNzIgNzIgMCAwIDEtMzUgOCA3MiA3MiAwIDEgMSAzNS0xMzYgODkgODkgMCAwIDAtNjctMjVtNjYgNDAtMjEgMjktMzQtMTEgMjEgMjktMjEgMjkgMzQtMTEgMjEgMjl2LTM2bDM0LTExLTM0LTExeiIvPjwvZz48L3N2Zz4K";

export type FlagDzProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Algeria. */
export function FlagDz({ height = 24, variant = "icon", alt = "Algeria", style, ...props }: FlagDzProps) {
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

export default FlagDz;
