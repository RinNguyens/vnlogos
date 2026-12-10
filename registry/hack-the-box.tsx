// Hack The Box logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5ZmVmMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIyLjUxIDYuNDU3LjAwMS0uMDEzYS45LjkgMCAwIDAtLjI3MS0uNjM4bC0uMDI3LS4wMjRxLS4wMjgtLjAyNS0uMDU3LS4wNDgtLjAzLS4wMjItLjA2LS4wNGwtLjAyOS0uMDItOS42MS01LjU0N2EuODkuODkgMCAwIDAtLjkyMi4wMDRMMS45MzMgNS42NzRsLS4wMy4wMi0uMDIzLjAxNC0uMDIuMDE1YTEgMSAwIDAgMC0uMTQ3LjEzNGwtLjAwMy4wMDNhLjkuOSAwIDAgMC0uMjIxLjU4NHYuMDE0bC0uMDAxLjAyN3YxMS4wN2MwIC4zMjguMTguNjMuNDY5Ljc4NGw5LjU5OSA1LjU0Mi4wMjMuMDExYTEgMSAwIDAgMCAuMTY2LjA3bC4wNC4wMS4wNzIuMDE1LjAzNS4wMDZhLjguOCAwIDAgMCAuMjE2IDBxLjAxOC0uMDAyLjAzNS0uMDA2bC4wNzItLjAxNC4wNC0uMDEyLjA2NC0uMDIyYTEgMSAwIDAgMCAuMTAyLS4wNDdsLjAyMy0uMDExIDkuNTk5LTUuNTQyYS44OS44OSAwIDAgMCAuNDY5LS43ODRWNi40Nzh6TTUuMjU1IDYuMDgybDYuNTM3LTMuNzc0YS40Mi40MiAwIDAgMSAuNDE4IDBsNi41MzcgMy43NzRhLjQxOC40MTggMCAwIDEgMCAuNzI1bC02LjUzNyAzLjc3NGEuNDIuNDIgMCAwIDEtLjQxOCAwTDUuMjU0IDYuODA3YS40MTguNDE4IDAgMCAxIDAtLjcyNW01LjYxNCAxNC4zNDVhLjQxNy40MTcgMCAwIDEtLjYyNi4zNjFsLTYuNTI0LTMuNzY2YS40Mi40MiAwIDAgMS0uMjA5LS4zNjFWOS4xMjdhLjQxNy40MTcgMCAwIDEgLjYyNi0uMzYxbDYuNTI0IDMuNzY2YS40Mi40MiAwIDAgMSAuMjA5LjM2MnptOS42MjMtMy43NjZhLjQyLjQyIDAgMCAxLS4yMDkuMzZsLTYuNTI0IDMuNzY3YS40MTcuNDE3IDAgMCAxLS42MjYtLjM2di03LjUzM2MwLS4xNS4wOC0uMjg3LjIwOS0uMzYybDYuNTI0LTMuNzY2YS40MTcuNDE3IDAgMCAxIC42MjYuMzZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjIuNTEgNi40NTcuMDAxLS4wMTNhLjkuOSAwIDAgMC0uMjcxLS42MzhsLS4wMjctLjAyNHEtLjAyOC0uMDI1LS4wNTctLjA0OC0uMDMtLjAyMi0uMDYtLjA0bC0uMDI5LS4wMi05LjYxLTUuNTQ3YS44OS44OSAwIDAgMC0uOTIyLjAwNEwxLjkzMyA1LjY3NGwtLjAzLjAyLS4wMjMuMDE0LS4wMi4wMTVhMSAxIDAgMCAwLS4xNDcuMTM0bC0uMDAzLjAwM2EuOS45IDAgMCAwLS4yMjEuNTg0di4wMTRsLS4wMDEuMDI3djExLjA3YzAgLjMyOC4xOC42My40NjkuNzg0bDkuNTk5IDUuNTQyLjAyMy4wMTFhMSAxIDAgMCAwIC4xNjYuMDdsLjA0LjAxLjA3Mi4wMTUuMDM1LjAwNmEuOC44IDAgMCAwIC4yMTYgMHEuMDE4LS4wMDIuMDM1LS4wMDZsLjA3Mi0uMDE0LjA0LS4wMTIuMDY0LS4wMjJhMSAxIDAgMCAwIC4xMDItLjA0N2wuMDIzLS4wMTEgOS41OTktNS41NDJhLjg5Ljg5IDAgMCAwIC40NjktLjc4NFY2LjQ3OHpNNS4yNTUgNi4wODJsNi41MzctMy43NzRhLjQyLjQyIDAgMCAxIC40MTggMGw2LjUzNyAzLjc3NGEuNDE4LjQxOCAwIDAgMSAwIC43MjVsLTYuNTM3IDMuNzc0YS40Mi40MiAwIDAgMS0uNDE4IDBMNS4yNTQgNi44MDdhLjQxOC40MTggMCAwIDEgMC0uNzI1bTUuNjE0IDE0LjM0NWEuNDE3LjQxNyAwIDAgMS0uNjI2LjM2MWwtNi41MjQtMy43NjZhLjQyLjQyIDAgMCAxLS4yMDktLjM2MVY5LjEyN2EuNDE3LjQxNyAwIDAgMSAuNjI2LS4zNjFsNi41MjQgMy43NjZhLjQyLjQyIDAgMCAxIC4yMDkuMzYyem05LjYyMy0zLjc2NmEuNDIuNDIgMCAwIDEtLjIwOS4zNmwtNi41MjQgMy43NjdhLjQxNy40MTcgMCAwIDEtLjYyNi0uMzZ2LTcuNTMzYzAtLjE1LjA4LS4yODcuMjA5LS4zNjJsNi41MjQtMy43NjZhLjQxNy40MTcgMCAwIDEgLjYyNi4zNnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type HackTheBoxLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hack The Box, brand colour #9FEF00. */
export function HackTheBoxLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hack The Box", style, ...props }: HackTheBoxLogoProps) {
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

export default HackTheBoxLogo;
