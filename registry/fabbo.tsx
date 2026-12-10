// Fabbo logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImZhYmJvLWIiIHgxPSIuMiIgeDI9Ii44IiB5MT0iMCIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmNWI4NGMiLz48c3RvcCBvZmZzZXQ9IjUwJSIgc3RvcC1jb2xvcj0iI2U4OTYyZSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2Q0ODIwZSIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0iZmFiYm8tYSIgd2lkdGg9IjEyNCUiIGhlaWdodD0iMTI0JSIgeD0iLTEyJSIgeT0iLTEyJSI+PGZlR2F1c3NpYW5CbHVyIGluPSJTb3VyY2VBbHBoYSIgcmVzdWx0PSJibHVyIiBzdGREZXZpYXRpb249IjgiLz48ZmVGbG9vZCBmbG9vZC1jb2xvcj0iI2U4OTYyZSIgZmxvb2Qtb3BhY2l0eT0iLjEyIiByZXN1bHQ9ImNvbG9yIi8+PGZlQ29tcG9zaXRlIGluPSJjb2xvciIgaW4yPSJibHVyIiBvcGVyYXRvcj0iaW4iIHJlc3VsdD0iZ2xvdyIvPjxmZU1lcmdlPjxmZU1lcmdlTm9kZSBpbj0iZ2xvdyIvPjxmZU1lcmdlTm9kZSBpbj0iU291cmNlR3JhcGhpYyIvPjwvZmVNZXJnZT48L2ZpbHRlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIGZpbGw9IiMwYzBmMWEiIHJ4PSI4MCIgcnk9IjgwIi8+PHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTg5NjJlIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iNyIgZD0iTTY4IDEzOFY4OHEwLTIwIDIwLTIwaDUwbTIzNiAwaDUwcTIwIDAgMjAgMjB2NTBNNjggMzc0djUwcTAgMjAgMjAgMjBoNTAiLz48cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiMyZGQ0YmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSI3IiBkPSJNMzc0IDQ0NGg1MHEyMCAwIDIwLTIwdi01MCIvPjxnIGZpbHRlcj0idXJsKCNmYWJiby1hKSI+PHBhdGggZmlsbD0idXJsKCNmYWJiby1iKSIgZD0iTTE3NCAxMjBoMTc2cTggMCA4IDh2MzZxMCA4LTggOEgyMzR2NTZoODRxOCAwIDggOHYzMnEwIDgtOCA4aC04NHYxMDhxMCA4LTggOGgtNDRxLTggMC04LThWMTI4cTAtOCA4LThaIi8+PC9nPjwvc3ZnPgo=";

export type FabboLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fabbo, brand colour #E8962E. */
export function FabboLogo({ size = 48, alt = "Fabbo", style, ...props }: FabboLogoProps) {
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

export default FabboLogo;
