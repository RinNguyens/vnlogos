// Flag of Congo - Brazzaville, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNnLWEiPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjciIGQ9Ik0tNzkuNSAzMmg2NDB2NDgwaC02NDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjFwdCIgY2xpcC1wYXRoPSJ1cmwoI2NnLWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3OS41IC0zMikiPjxwYXRoIGZpbGw9IiNmZjAiIGQ9Ik0tMTE5LjUgMzJoNzIwdjQ4MGgtNzIweiIvPjxwYXRoIGZpbGw9IiMwMGNhMDAiIGQ9Ik0tMTE5LjUgMzJ2NDgwbDQ4MC00ODB6Ii8+PHBhdGggZmlsbD0icmVkIiBkPSJNMTIwLjUgNTEyaDQ4MFYzMnoiLz48L2c+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNnLXNxdWFyZS1hIj48cGF0aCBmaWxsLW9wYWNpdHk9Ii43IiBkPSJNMTE1LjcgMGg0OTYuMXY0OTZoLTQ5NnoiLz48L2NsaXBQYXRoPjwvZGVmcz48ZyBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMXB0IiBjbGlwLXBhdGg9InVybCgjY2ctc3F1YXJlLWEpIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTE5LjUpc2NhbGUoMS4wMzIpIj48cGF0aCBmaWxsPSIjZmYwIiBkPSJNMCAwaDc0NHY0OTZIMHoiLz48cGF0aCBmaWxsPSIjMDBjYTAwIiBkPSJNMCAwdjQ5Nkw0OTYgMHoiLz48cGF0aCBmaWxsPSJyZWQiIGQ9Ik0yNDggNDk2aDQ5NlYweiIvPjwvZz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iY2ctcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNjZy1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTM4NCAwaDEyOHYxMjhMMzUyIDM1MiAxMjggNTEySDBWMzg0bDE2MC0yMjRaIi8+PHBhdGggZmlsbD0iIzZkYTU0NCIgZD0iTTAgMzg0IDM4NCAwSDBaIi8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTUxMiAxMjggMTI4IDUxMmgzODR6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagCgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Congo - Brazzaville. */
export function FlagCg({ height = 24, variant = "icon", alt = "Congo - Brazzaville", style, ...props }: FlagCgProps) {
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

export default FlagCg;
