// Flag of Greece, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBoNjQwdjUzLjNIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDUzLjNoNjQwdjUzLjRIMHoiLz48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDEwNi43aDY0MFYxNjBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDE2MGg2NDB2NTMuM0gweiIvPjxwYXRoIGZpbGw9IiMwZDVlYWYiIGQ9Ik0wIDBoMjY2Ljd2MjY2LjdIMHoiLz48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDIxMy4zaDY0MHY1My40SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAyNjYuN2g2NDBWMzIwSDB6Ii8+PHBhdGggZmlsbD0iIzBkNWVhZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAzMjBoNjQwdjUzLjNIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDM3My4zaDY0MHY1My40SDB6Ii8+PGcgZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2Utd2lkdGg9IjEuMyI+PHBhdGggZD0iTTEwNi43IDBIMTYwdjI2Ni43aC01My4zeiIvPjxwYXRoIGQ9Ik0wIDEwNi43aDI2Ni43VjE2MEgweiIvPjwvZz48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBkPSJNMCA0MjYuN2g2NDBWNDgwSDB6Ii8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDBoNTEydjU3SDB6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCA1N2g1MTJ2NTdIMHoiLz48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDExNGg1MTJ2NTdIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDE3MWg1MTJ2NTdIMHoiLz48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDIyOGg1MTJ2NTYuOUgweiIvPjxwYXRoIGZpbGw9IiNmZmYiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTAgMjg0LjloNTEydjU3SDB6Ii8+PHBhdGggZmlsbD0iIzBkNWVhZiIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMCAzNDEuOWg1MTJ2NTdIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDM5OC45aDUxMnY1N0gweiIvPjxwYXRoIGZpbGw9IiMwZDVlYWYiIGQ9Ik0wIDBoMjg0Ljl2Mjg0LjlIMHoiLz48ZyBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHN0cm9rZS13aWR0aD0iMS4zIj48cGF0aCBkPSJNMTE0IDBoNTd2Mjg0LjloLTU3eiIvPjxwYXRoIGQ9Ik0wIDExNGgyODQuOXY1N0gweiIvPjwvZz48cGF0aCBmaWxsPSIjMGQ1ZWFmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0wIDQ1NWg1MTJ2NTdIMHoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZ3Itcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNnci1yb3VuZC1hKSI+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGg5OWwyOSAzMiAyOC0zMmgzNTZ2NTdsLTMyIDI4IDMyIDI5djU3bC0zMiAyOCAzMiAyOXY1N2wtMzIgMjggMzIgMjh2NTdsLTMyIDI5IDMyIDI4djU3SDB2LTU3bDMyLTI4LTMyLTI5di01NmwzMi0yOS0zMi0yOFYxNzFsMzItMjktMzItMjhaIi8+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTk5IDB2MTE0SDB2NTdoOTl2MTE0SDB2NTdoNTEydi01N0gxNTZWMTcxaDEwMHYtNTdIMTU2VjBabTE1NyA1N3Y1N2gyNTZWNTdabTAgMTE0djU3aDI1NnYtNTdaTTAgMzk4djU3aDUxMnYtNTd6Ii8+PC9nPjwvc3ZnPgo=";

export type FlagGrProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Greece. */
export function FlagGr({ height = 24, variant = "icon", alt = "Greece", style, ...props }: FlagGrProps) {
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

export default FlagGr;
