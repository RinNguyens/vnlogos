// MediaTek logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGN1cnNvcj0iZGVmYXVsdCIgdmlld0JveD0iLTMuMDYgLTIuNTcgMTYzLjI5IDQ1LjYyIj48dGl0bGU+TWVkaWFUZWs8L3RpdGxlPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PHBhdGggZmlsbD0iI2VjOTQzMCIgZD0iTTEzNy4xNSAzNi44NGE2LjkgNi45IDAgMCAxLTUuMzQgMy4wNUgyLjI3Yy0xLjk1IDAtMi43NC0xLjM3LTEuNzUtMy4wNWwxOS41LTMzLjJBNi45IDYuOSAwIDAgMSAyNS4zOC42SDE1NC45YzEuOTUgMCAyLjc0IDEuMzcgMS43NSAzLjA1eiIvPjxnIGZpbGw9IiNmZmZmZmUiPjxwYXRoIGQ9Ik0xMTcuMTEgMjYuMjNoMy41N3YtMTIuN2gtMy41N3ptOC43LTYuMzN2LS4wM2wzLjY3LTYuMzRoLTMuNTdsLTMuNjYgNi4zNC4wMi4wM2gtLjAybDMuNjYgNi4zM2gzLjU3em0tMzkuMzgtNi4zN2gtMi44N2wtNy4zNCAxMi43aDMuNjJsNS4yMi05LjA0djkuMDRoMy42MXYtMTIuN3pNNDcuMyAyMC45NGg1LjYybDEuMjItMi4wOGgtNS43eiIvPjxwYXRoIGQ9Ik00Ni4xNiAxOC4zNWMwLTEuNi40OC0yLjIgMi4wNC0yLjJoNS4wOWwxLjUxLTIuNjRoLTcuMTNjLTMuMDQgMC01LjA1IDEuMDctNS4wNSA0LjkxdjcuODRINTMuNmwxLjUyLTIuNjNoLTguOTZ6bTYxLjcgMi41OWg1LjYybDEuMjItMi4wOEgxMDl6Ii8+PHBhdGggZD0iTTEwNi44MyAxOC4zNWMwLTEuNi40OS0yLjIgMi4wNS0yLjJoNS4wOGwxLjUyLTIuNjRoLTcuMTRjLTMuMDMgMC01LjA0IDEuMDctNS4wNCA0LjkxdjcuODRoMTAuOThsMS41MS0yLjYzaC04Ljk2em0tMTYuNTgtMi4xN2g0LjQ0djEwLjA1aDMuNVYxNi4xOGgzLjI4bDEuNTItMi42NUg5MS43N3ptLTI3Ljc3IDcuNDVoLTEuOTR2LTcuNWgxLjk0YzIuODIgMCAzLjcuNSAzLjcgMy42NiAwIDMuMTUtLjg4IDMuODQtMy43IDMuODRtLjc2LTEwLjEyaC02LjEydjEyLjc1aDYuMjhjNC40MiAwIDYuNC0xLjcgNi40LTYuNDggMC00LjUtMS45Ni02LjI3LTYuNTYtNi4yN204LjU2IDEyLjcyaDMuNTd2LTEyLjdINzEuOHpNMzIuNjggMjB2LTYuNDZsLTQuMjQuMDItNy4zMyAxMi42N2gzLjVsNC41LTcuNzh2Ny43M2wtLjAzLjA1aC4wM3YuMDFoMy41N2w0LjQtNy43OXY3LjhoMy41N3YtMTIuN2gtNC4yNHoiLz48L2c+PC9nPjwvc3ZnPgo=";

export type MediatekLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** MediaTek, brand colour #EC9430. */
export function MediatekLogo({ size = 48, alt = "MediaTek", style, ...props }: MediatekLogoProps) {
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

export default MediatekLogo;
