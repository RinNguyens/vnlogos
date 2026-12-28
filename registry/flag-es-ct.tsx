// Flag of Catalonia, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjZmNkZDA5IiBkPSJNMCAwaDY0MHY0ODBIMHoiLz48cGF0aCBzdHJva2U9IiNkYTEyMWEiIHN0cm9rZS13aWR0aD0iNjAiIGQ9Ik0wIDkwaDgxMG0wIDEyMEgwbTAgMTIwaDgxMG0wIDEyMEgwIiB0cmFuc2Zvcm09InNjYWxlKC43OTAxMiAuODg4ODkpIi8+PC9zdmc+Cg==";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjZmNkZDA5IiBkPSJNMCAwaDUxMnY1MTJIMHoiLz48cGF0aCBzdHJva2U9IiNkYTEyMWEiIHN0cm9rZS13aWR0aD0iNjAiIGQ9Ik0wIDkwaDgxMG0wIDEyMEgwbTAgMTIwaDgxMG0wIDEyMEgwIiB0cmFuc2Zvcm09InNjYWxlKC42MzIxIC45NDgxNSkiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0iZXMtY3Qtcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCNlcy1jdC1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2ZmZGE0NCIgZD0iTTAgMHY1N2wzMiAyOS0zMiAyOHY1N2wzMiAyOS0zMiAyOHY1N2wzMiAyOC0zMiAyOHY1N2wzMiAyOS0zMiAyOHY1N2g1MTJ2LTU3bC0zMi0yOCAzMi0yOXYtNTdsLTMyLTI4IDMyLTI4di01N2wtMzItMjggMzItMjl2LTU3bC0zMi0yOCAzMi0yOVYweiIvPjxwYXRoIGZpbGw9IiNkODAwMjciIGQ9Ik0wIDU3aDUxMnY1N0gwWm0wIDExNGg1MTJ2NTdIMFptMCAxMTRoNTEydjU2SDBabTAgMTEzaDUxMnY1N0gwWiIvPjwvZz48L3N2Zz4K";

export type FlagEsCtProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of Catalonia. */
export function FlagEsCt({ height = 24, variant = "icon", alt = "Catalonia", style, ...props }: FlagEsCtProps) {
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

export default FlagEsCt;
