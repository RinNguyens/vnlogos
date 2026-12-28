// Flag of U.S. Outlying Islands, from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawing from thesvg.org (flag-icons, (c) 2013 Panayiotis Lipiridis; circle-flags, (c) HatScripts), MIT licensed:
// https://github.com/RinNguyens/vnlogos/blob/main/THIRD_PARTY_NOTICES.md
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNDgwIj48cGF0aCBmaWxsPSIjYmQzZDQ0IiBkPSJNMCAwaDY0MHY0ODBIMCIvPjxwYXRoIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIzNyIgZD0iTTAgNTUuM2g2NDBNMCAxMjloNjQwTTAgMjAzaDY0ME0wIDI3N2g2NDBNMCAzNTFoNjQwTTAgNDI1aDY0MCIvPjxwYXRoIGZpbGw9IiMxOTJmNWQiIGQ9Ik0wIDBoMzY0Ljh2MjU4LjVIMCIvPjxtYXJrZXIgaWQ9InVtLWEiIG1hcmtlckhlaWdodD0iMzAiIG1hcmtlcldpZHRoPSIzMCI+PHBhdGggZmlsbD0iI2ZmZiIgZD0ibTE0IDAgOSAyN0wwIDEwaDI4TDUgMjd6Ii8+PC9tYXJrZXI+PHBhdGggZmlsbD0ibm9uZSIgbWFya2VyLW1pZD0idXJsKCN1bS1hKSIgZD0ibTAgMCAxNiAxMWg2MSA2MSA2MSA2MSA2MEw0NyAzN2g2MSA2MSA2MCA2MUwxNiA2M2g2MSA2MSA2MSA2MSA2MEw0NyA4OWg2MSA2MSA2MCA2MUwxNiAxMTVoNjEgNjEgNjEgNjEgNjBMNDcgMTQxaDYxIDYxIDYwIDYxTDE2IDE2Nmg2MSA2MSA2MSA2MSA2MEw0NyAxOTJoNjEgNjEgNjAgNjFMMTYgMjE4aDYxIDYxIDYxIDYxIDYweiIvPjwvc3ZnPgo=";
const square = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cGF0aCBmaWxsPSIjYmQzZDQ0IiBkPSJNMCAwaDUxMnY1MTJIMCIvPjxwYXRoIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI0MCIgZD0iTTAgNThoNTEyTTAgMTM3aDUxMk0wIDIxNmg1MTJNMCAyOTVoNTEyTTAgMzc0aDUxMk0wIDQ1M2g1MTIiLz48cGF0aCBmaWxsPSIjMTkyZjVkIiBkPSJNMCAwaDM5MHYyNzVIMHoiLz48bWFya2VyIGlkPSJ1bS1zcXVhcmUtYSIgbWFya2VySGVpZ2h0PSIzMCIgbWFya2VyV2lkdGg9IjMwIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTUgMCA5LjMgMjguNkwwIDExaDMwTDUuNyAyOC42Ii8+PC9tYXJrZXI+PHBhdGggZmlsbD0ibm9uZSIgbWFya2VyLW1pZD0idXJsKCN1bS1zcXVhcmUtYSkiIGQ9Im0wIDAgMTggMTFoNjUgNjUgNjUgNjUgNjZMNTEgMzloNjUgNjUgNjUgNjVMMTggNjZoNjUgNjUgNjUgNjUgNjZMNTEgOTRoNjUgNjUgNjUgNjVMMTggMTIxaDY1IDY1IDY1IDY1IDY2TDUxIDE0OWg2NSA2NSA2NSA2NUwxOCAxNzdoNjUgNjUgNjUgNjUgNjZMNTEgMjA1aDY1IDY1IDY1IDY1TDE4IDIzMmg2NSA2NSA2NSA2NSA2NnoiLz48L3N2Zz4K";
const round = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48bWFzayBpZD0idW0tcm91bmQtYSI+PGNpcmNsZSBjeD0iMjU2IiBjeT0iMjU2IiByPSIyNTYiIGZpbGw9IiNmZmYiLz48L21hc2s+PGcgbWFzaz0idXJsKCN1bS1yb3VuZC1hKSI+PHBhdGggZmlsbD0iI2VlZSIgZD0iTTI1NiAwaDI1NnY2NGwtMzIgMzIgMzIgMzJ2NjRsLTMyIDMyIDMyIDMydjY0bC0zMiAzMiAzMiAzMnY2NGwtMjU2IDMyTDAgNDQ4di02NGwzMi0zMi0zMi0zMnYtNjR6Ii8+PHBhdGggZmlsbD0iI2Q4MDAyNyIgZD0iTTIyNCA2NGgyODh2NjRIMjI0Wm0wIDEyOGgyODh2NjRIMjU2Wk0wIDMyMGg1MTJ2NjRIMFptMCAxMjhoNTEydjY0SDBaIi8+PHBhdGggZmlsbD0iIzAwNTJiNCIgZD0iTTAgMGgyNTZ2MjU2SDBaIi8+PHBhdGggZmlsbD0iI2VlZSIgZD0ibTE4NyAyNDMgNTctNDFoLTcwbDU3IDQxLTIyLTY3em0tODEgMCA1Ny00MUg5M2w1NyA0MS0yMi02N3ptLTgxIDAgNTctNDFIMTJsNTcgNDEtMjItNjd6bTE2Mi04MSA1Ny00MWgtNzBsNTcgNDEtMjItNjd6bS04MSAwIDU3LTQxSDkzbDU3IDQxLTIyLTY3em0tODEgMCA1Ny00MUgxMmw1NyA0MS0yMi02N1ptMTYyLTgyIDU3LTQxaC03MGw1NyA0MS0yMi02N1ptLTgxIDAgNTctNDFIOTNsNTcgNDEtMjItNjd6bS04MSAwIDU3LTQxSDEybDU3IDQxLTIyLTY3WiIvPjwvZz48L3N2Zz4K";

export type FlagUmProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height"> & {
  /** Height in px; the width follows the shape. */
  height?: number;
  /** "icon" is 4:3, "square" is 1:1, "round" is a circle. */
  variant?: "icon" | "square" | "round";
};

/** Flag of U.S. Outlying Islands. */
export function FlagUm({ height = 24, variant = "icon", alt = "U.S. Outlying Islands", style, ...props }: FlagUmProps) {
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

export default FlagUm;
