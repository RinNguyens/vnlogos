// Cetus Protocol logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48ZGVmcz48Y2xpcFBhdGggaWQ9ImNldHVzLXByb3RvY29sLWMiPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTI1Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGNpcmNsZSBjeD0iMTI1IiBjeT0iMTI1IiByPSIxMjUiLz48ZyBjbGlwLXBhdGg9InVybCgjY2V0dXMtcHJvdG9jb2wtYykiPjxwYXRoIGZpbGw9IiM2OGZmZDgiIGQ9Ik0xMTguNyA0MS4zYy0xLjQgMC0yLjcuMi0yLjkuM3MtMS4zLjMtMi43LjRjLTIuNS4yLTMuNy41LTggMS41YTczIDczIDAgMCAwLTIwLjUgOC4zQTc2IDc2IDAgMCAwIDQ3LjcgMTA1bC0uNSAzLjVhMTE5IDExOSAwIDAgMCAwIDEzLjlsLjUgMy43YTczIDczIDAgMCAwIDIwLjIgNDBxMy44IDMuOCAzLjYgNC4yIDAgLjYuNi45QTg0IDg0IDAgMCAwIDg1IDE3NGExMjkgMTI5IDAgMCAwIDI1LjEtLjYgODMgODMgMCAwIDAgNjEuOS00OS43bDEuMi0zLjJjMS0yLjggMy41LTIuNS0yMy43LTIuNS0yOCAwLTI5LjIgMC0zNS41LTIuM2EzMSAzMSAwIDAgMS0xNS43LTEzLjIgMjcuNiAyNy42IDAgMCAxIDcuOC0zNiAzMyAzMyAwIDAgMSA3LjctNC41IDMyIDMyIDAgMCAxIDIyLjYgMCAzMiAzMiAwIDAgMSAxNS44IDE0LjFjMy43IDcgNC4xIDE1LjcgMSAyMy4zLTEuMiAzLTEuMiAzIDQuNyAyLjMgNy44LS44IDEzLjYtNC4yIDE1LjctOS41bC45LTIuNGMwLS40LjgtLjYgMS4xLS4zIDEuNSAxLjIgMC05LTIuMy0xNS4zLTMuMi05LTctMTUuOS0xMi41LTIzbC0yLjQtMy0yLjYtMS4xYTc2IDc2IDAgMCAwLTEwLjgtMy42Yy05LjctMi4yLTE3LTIuOS0yNi4zLTIuMiIvPjxwYXRoIGZpbGw9IiMwMGQ0OWUiIGQ9Ik0xNTYuOCA0OC4yYzQuOCA1LjEgMTAuOCAxNSAxMy42IDIyLjNhNTkgNTkgMCAwIDEgNC4zIDE3LjVxLS4xIDEuNy40IDEuNC40LS4xIDEuNCAxLjYgNS4xIDguOCAxOC44IDEwLjcgNS40LjYgNiAwIC44LTEtMi4xLTkuNWE3NiA3NiAwIDAgMC00MS00NC4xYy0yLjQtMS0yLjUtMS0xLjQgMG0xNC43IDY5LjguNC41Yy4zLjQuMy42LS4yIDJhOTYgOTYgMCAwIDEtNi42IDE0IDgwIDgwIDAgMCAxLTgwLjEgMzhsLTMuNi0uNmE1NyA1NyAwIDAgMS0xMC0yLjdsLTEtLjguNi44LjYuOS0uNyAyLjYtNSAyMC44LTIgOC4xcS0xLjIgNC41LS42IDVhNTEgNTEgMCAwIDAgNDcuNS0xMy41YzEuOC0xLjkgMy41LTMuNSAzLjctMy42aDMuM2M0LjMuNCAxNC45LjIgMTktLjVhNzcgNzcgMCAwIDAgNjQtNTUuNCA0OSA0OSAwIDAgMCAxLjktMTUuM2MtLjMtLjMtMzEuMi0uNi0zMS4yLS4zIi8+PC9nPjwvc3ZnPgo=";

export type CetusProtocolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Cetus Protocol, brand colour #68FFD8. */
export function CetusProtocolLogo({ size = 48, alt = "Cetus Protocol", style, ...props }: CetusProtocolLogoProps) {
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

export default CetusProtocolLogo;
