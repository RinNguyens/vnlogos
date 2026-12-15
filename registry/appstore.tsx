// App Store logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJhcHBzdG9yZS1hIiB4MT0iNTAlIiB4Mj0iNTAlIiB5MT0iMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMTdjOWZiIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMWE3NGU4Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhcHBzdG9yZS1hKSIgZD0iTTU2LjA2IDBoMTQzLjg4QTU2LjA2IDU2LjA2IDAgMCAxIDI1NiA1Ni4wNnYxNDMuODhBNTYuMDYgNTYuMDYgMCAwIDEgMTk5Ljk0IDI1Nkg1Ni4wNkE1Ni4wNiA1Ni4wNiAwIDAgMSAwIDE5OS45NFY1Ni4wNkE1Ni4wNiA1Ni4wNiAwIDAgMSA1Ni4wNiAwIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTgyLjA0IDE4NS44MWguMDNsLTguNzYgMTUuMTdhMTEuNTcgMTEuNTcgMCAxIDEtMjAuMDQtMTEuNTdsNi40NS0xMS4xNy42Mi0xLjA3YzEuMS0xLjU5IDMuODMtNC4zMyA5LjI5LTMuODIgMCAwIDEyLjgzIDEuNCAxMy43NiA4LjA3IDAgMCAuMTMgMi4yLTEuMzUgNC4zOW0xMjQuMTUtMzguNzJoLTI3LjNjLTEuODYtLjEyLTIuNjctLjc5LTIuOTktMS4xN2wtLjAyLS4wNC0yOS4yMi01MC42LS4wMy4wMi0xLjc2LTIuNTFjLTIuODctNC40LTcuNDMgNi44NC03LjQzIDYuODQtNS40NCAxMi41MS43NyAyNi43NCAyLjk0IDMxLjA0bDQwLjU4IDcwLjNBMTEuNTcgMTEuNTcgMCAxIDAgMjAxIDE4OS4zOGwtMTAuMTQtMTcuNTdjLS4yLS40My0uNTQtMS41OSAxLjU0LTEuNmgxMy43OGExMS41NyAxMS41NyAwIDEgMCAwLTIzLjEzbS01MyAxNS43M3MxLjQ1IDcuNC00LjE5IDcuNEg0OC4xYTExLjU3IDExLjU3IDAgMSAxIDAtMjMuMTNoMjUuOTRjNC4xOS0uMjQgNS4xOC0yLjY2IDUuMTgtMi42NmwuMDMuMDEgMzMuODYtNTguNjVoLS4wMWMuNjEtMS4xMy4xLTIuMi4wMS0yLjM3bC0xMS4xOC0xOS4zN2ExMS41NyAxMS41NyAwIDEgMSAyMC4wNC0xMS41N2w1LjE4IDguOTggNS4xOC04Ljk3YTExLjU3IDExLjU3IDAgMCAxIDIwLjA0IDExLjU3bC00Ny4xMiA4MS42MWMtLjIuNS0uMjcgMS4yOCAxLjI3IDEuNDJoMjguMTZ2LjI3czE2LjI4LjI2IDE4LjUgMTUuNDYiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtOC44IDE0LjkyIDYuMTItMTEuMDRxLjEzLS4yMi4yNC0uNDYuMS0uMi4xNy0uNDRhMS42IDEuNiAwIDAgMC0uMDctLjk3IDEuNSAxLjUgMCAwIDAtLjYyLS43NCAxLjQgMS40IDAgMCAwLS45Mi0uMnEtLjQ5LjA4LS44NC40NC0uMTYuMTYtLjI5LjM3bC0uMjYuNDUtLjM4LjctLjM5LS43cS0uMTItLjIzLS4yNi0uNDVhMiAyIDAgMCAwLS4yOC0uMzcgMS41IDEuNSAwIDAgMC0uODQtLjQzIDEuNCAxLjQgMCAwIDAtLjkzLjIgMS41IDEuNSAwIDAgMC0uNjIuNzMgMS42IDEuNiAwIDAgMC0uMDYuOTdxLjA2LjIzLjE2LjQ0bC4yNS40NiAxLjI0IDIuMjYtNC44NiA4Ljc4SDEuNTNxLS4yMy4wMi0uNDUuMDgtLjQ3LjE0LS43OC41NWExLjYgMS42IDAgMCAwIDAgMS44NXEuMy40MS43OC41NS4yMy4wNi40NS4wN2wuNS4wMWgxMy4xbC4xLS4yN2MuNDEtMS40MS0uNjItMi44NC0yLjA0LTIuODR6bS01LjY5IDMuNjItLjc5IDEuNS0uMjQuNDdhMiAyIDAgMCAwLS4xNi40NiAxLjcgMS43IDAgMCAwIC4wNyAxcS4xOS40OS42Ljc1Yy40MS4yNi42LjI1LjkuMnEuNDgtLjA3LjgzLS40NC4xNi0uMTcuMjgtLjM4bC4yNS0uNDZMNiAxOS40NmMtLjA5LS4xNS0uOTUtMS40Ny0yLjg5LS45Mm0yMC41OS0zYTEuNSAxLjUgMCAwIDAtLjc4LS41NCAyIDIgMCAwIDAtLjQ1LS4wOGgtMy44MmwtNC40LTcuODJhNCA0IDAgMCAwLTEuMDcgMi4yIDQuNiA0LjYgMCAwIDAgLjU1IDNMMTkgMjEuN2wuMjYuNDRxLjEyLjIuMjguMzYuMzYuMzUuODUuNDJjLjQ5LjA3LjY0LS4wMi45Mi0uMTlhMS41IDEuNSAwIDAgMCAuNjItLjcycS4yLS40OC4wNy0uOTdhMiAyIDAgMCAwLS4xNy0uNDNxLS4xMS0uMjMtLjI0LS40NWwtMS4yMi0yLjE3aDEuNmwuNS0uMDFxLjIzIDAgLjQ1LS4wN2ExLjUgMS41IDAgMCAwIC43OC0uNTQgMS41IDEuNSAwIDAgMCAuMy0uOTIgMS41IDEuNSAwIDAgMC0uMy0uOTEiLz48L3N2Zz4K\") center / contain no-repeat";

export type AppstoreLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** App Store, brand colour #0D96F6. */
export function AppstoreLogo({ size = 48, variant = "icon", color = "currentColor", alt = "App Store", style, ...props }: AppstoreLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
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

export default AppstoreLogo;
