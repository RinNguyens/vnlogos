// Fortinet logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHZpZXdCb3g9Ii05LjkgLTEwLjEgNTA3LjQgNzUuMSI+PHRpdGxlPkZvcnRpbmV0PC90aXRsZT48cGF0aCBkPSJNMjc5LjkgMTEuN1YwaDEzLjR2NTQuOGgtMTMuNHpNMjIwLjkgMGg1MS43djExLjhoLTI0LjN2NDMuMUgyMzVWMTEuOGgtMTQuMXptMjY2LjcgMHYxMS44aC0yNC4zdjQzLjFINDUwVjExLjhoLTE0LjFWMHpNMCAwaDU4djExLjhIMTMuNHYxMS43aDM4djExLjhoLTM4djE5LjVIMHptMzc0LjUgMGg1NHYxMS44aC00MC42djkuOGgzMy4zdjExLjhoLTMzLjN2OS44aDQxLjNWNTVoLTU0Ljd6bS0xMC4zIDE1LjV2MzkuM2gtMTMuNFYxNS41YzAtMi4xLTEuNi0zLjctMy43LTMuN2gtMzB2NDMuMWgtMTMuNFYwaDQ1YzguNSAwIDE1LjUgNyAxNS41IDE1LjVNMjAwLjMgMGgtNDUuN3Y1NC44SDE2OFYzNS4zaDMwYTMgMyAwIDAgMSAyLjkgM3YxNi42aDEzLjRWMzguMWMwLTIuOS0xLjYtNS40LTQtNi44IDIuOS0yLjcgNC43LTYuNiA0LjctMTAuOHYtNS44Yy4xLTguMS02LjUtMTQuNy0xNC43LTE0LjdtMS40IDIwLjVhMyAzIDAgMCAxLTMgM0gxNjhWMTEuOGgzMC43YTMgMyAwIDAgMSAzIDN6Ii8+PHBhdGggZmlsbD0iI2RhMjkxYyIgZD0iTTE0NC4yIDIwLjR2MTQuMkgxMjJWMjAuNHpNOTMuOSA1NC44SDExNlY0MC42SDkzLjl6bTUwLjMtNDIuOWMwLTYuNi01LjMtMTEuOS0xMS45LTExLjloLTEwLjJ2MTQuMmgyMi4xek05My45IDB2MTQuMkgxMTZWMHpNNjUuNyAyMC40djE0LjJoMjIuMVYyMC40ek0xMjIgNTQuOGgxMC4yYzYuNiAwIDExLjktNS4zIDExLjktMTEuOXYtMi4zSDEyMnpNNjUuNyA0Mi45YzAgNi42IDUuMyAxMS45IDExLjkgMTEuOWgxMC4yVjQwLjZINjUuN3ptMC0zMXYyLjNoMjIuMVYwSDc3LjZDNzEgMCA2NS43IDUuMyA2NS43IDExLjkiLz48L3N2Zz4K";

export type FortinetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Fortinet, brand colour #000000. */
export function FortinetLogo({ size = 48, alt = "Fortinet", style, ...props }: FortinetLogoProps) {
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

export default FortinetLogo;
