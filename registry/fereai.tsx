// FereAI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iIzA0MDQwNCIgcng9IjExMiIvPjxnIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48cGF0aCBzdHJva2Utd2lkdGg9IjEzLjEiIGQ9Im0yOTEuMiA4OS4yIDIwLjMgMTcuOG00MC44IDguNCAxMS45IDI0LjFtMzQuNiAyMy40IDEuNyAyNi44bTIzIDM0LjktOC42IDI1LjVtNy45IDQwLjlMNDA1IDMxMS4zbS04LjQgNDAuOEwzNzIuNSAzNjRtLTIzLjQgMzQuNi0yNi44IDEuN20tMzQuOSAyMy0yNS41LTguNm0tNDAuOSA3LjktMjAuMy0xNy44bS00MC44LTguNEwxNDggMzcyLjNtLTM0LjYtMjMuNC0xLjctMjYuOG0tMjMtMzQuOSA4LjYtMjUuNW0tNy45LTQwLjkgMTcuOC0yMC4zbTguNC00MC44IDI0LjEtMTEuOW0yMy40LTM0LjYgMjYuOC0xLjdtMzQuOS0yMyAyNS41IDguNiIvPjxwYXRoIHN0cm9rZS13aWR0aD0iMTcuNCIgZD0ibTI0OC4zIDEyOS40IDI0LjUgMTEuNG0zMS4xLTIuMyAxNy4yIDIwLjltMjkgMTEuNSA2LjQgMjYuM20yMS4yIDIyLjktNS43IDI2LjVtOS4yIDI5LjgtMTYuNiAyMS40bS00LjcgMzAuOS0yNC4yIDEybS0xNy42IDI1LjgtMjcuMS4zbS0yNy4xIDE1LjZMMjM5LjQgMzcxbS0zMS4xIDIuMy0xNy4yLTIwLjltLTI5LTExLjUtNi40LTI2LjNtLTIxLjItMjIuOSA1LjctMjYuNW0tOS4yLTI5LjggMTYuNi0yMS40bTQuNy0zMC45IDI0LjItMTJtMTcuNi0yNS44IDI3LjEtLjMiLz48cGF0aCBzdHJva2Utd2lkdGg9IjIxLjYiIGQ9Im0yODcuMyAxNzcuNyAxNS45IDIxLjhtMjcuMSAxNi42LTEuOSAyNi45bTEwLjEgMzAuMS0xOC43IDE5LjRNMzA4LjIgMzIybC0yNi44IDIuOW0tMjcuOSAxNS4yTDIzMS4xIDMyNW0tMzEuMS02LjMtNy40LTI1LjltLTE5LjgtMjQuOSAxMC45LTI0LjZtLjgtMzEuNyAyNC4yLTExLjltMjEuMS0yMy44IDI2LjEgNi41Ii8+PC9nPjwvc3ZnPgo=";

export type FereaiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** FereAI, brand colour #040404. */
export function FereaiLogo({ size = 48, alt = "FereAI", style, ...props }: FereaiLogoProps) {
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

export default FereaiLogo;
