// KuCoin logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xLjY1IDAgMTg2LjU0IDIwMS42NSI+PHBhdGggZmlsbD0iIzAwYjQ3ZCIgZD0ibTU3LjcgOTkuOTEgNTkuMjQgNTkuMjUgMzcuNDQtMzcuNDVhMTYuOTcgMTYuOTcgMCAwIDEgMjMuOTQgMCAxNyAxNyAwIDAgMSAwIDIzLjk0bC00OS40MSA0OS40MWExNi45NyAxNi45NyAwIDAgMS0yMy45NCAwbC03MC45NS03MS4xMnY0Mi40YzAgOS4yMy03LjUyIDE3LjAxLTE3IDE3LjAxQTE2LjkgMTYuOSAwIDAgMSAwIDE2Ni4zNFYzNGExNi45IDE2LjkgMCAwIDEgMTcuMDEtMTcgMTYuOSAxNi45IDAgMCAxIDE3LjAxIDE3djQyLjA2bDcxLjEyLTcxLjEyYTE2Ljk3IDE2Ljk3IDAgMCAxIDIzLjk0IDBsNDkuNCA0OS40YTE3IDE3IDAgMCAxIDAgMjMuOTUgMTYuOTcgMTYuOTcgMCAwIDEtMjMuOTMgMGwtMzcuNDQtMzcuNDUtNTkuNCA1OS4yNHptNTkuNDEtMTdhMTYuOSAxNi45IDAgMCAwLTE3LjAxIDE3IDE2LjkgMTYuOSAwIDAgMCAxNy4wMSAxNy4wMiAxNi45IDE2LjkgMCAwIDAgMTcuMDEtMTcuMDJjLS4xNy05LjQ4LTcuNy0xNy0xNy0xNyIvPjwvc3ZnPgo=";

export type KucoinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** KuCoin, brand colour #00B47D. */
export function KucoinLogo({ size = 48, alt = "KuCoin", style, ...props }: KucoinLogoProps) {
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

export default KucoinLogo;
