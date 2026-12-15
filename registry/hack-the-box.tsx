// Hack The Box logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM5ZmVmMDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIyLjUxIDYuNDU3LjAwMS0uMDEzYS45LjkgMCAwIDAtLjI3MS0uNjM4bC0uMDI3LS4wMjRxLS4wMjgtLjAyNS0uMDU3LS4wNDgtLjAzLS4wMjItLjA2LS4wNGwtLjAyOS0uMDItOS42MS01LjU0N2EuODkuODkgMCAwIDAtLjkyMi4wMDRMMS45MzMgNS42NzRsLS4wMy4wMi0uMDIzLjAxNC0uMDIuMDE1YTEgMSAwIDAgMC0uMTQ3LjEzNGwtLjAwMy4wMDNhLjkuOSAwIDAgMC0uMjIxLjU4NHYuMDE0bC0uMDAxLjAyN3YxMS4wN2MwIC4zMjguMTguNjMuNDY5Ljc4NGw5LjU5OSA1LjU0Mi4wMjMuMDExYTEgMSAwIDAgMCAuMTY2LjA3bC4wNC4wMS4wNzIuMDE1LjAzNS4wMDZhLjguOCAwIDAgMCAuMjE2IDBxLjAxOC0uMDAyLjAzNS0uMDA2bC4wNzItLjAxNC4wNC0uMDEyLjA2NC0uMDIyYTEgMSAwIDAgMCAuMTAyLS4wNDdsLjAyMy0uMDExIDkuNTk5LTUuNTQyYS44OS44OSAwIDAgMCAuNDY5LS43ODRWNi40Nzh6TTUuMjU1IDYuMDgybDYuNTM3LTMuNzc0YS40Mi40MiAwIDAgMSAuNDE4IDBsNi41MzcgMy43NzRhLjQxOC40MTggMCAwIDEgMCAuNzI1bC02LjUzNyAzLjc3NGEuNDIuNDIgMCAwIDEtLjQxOCAwTDUuMjU0IDYuODA3YS40MTguNDE4IDAgMCAxIDAtLjcyNW01LjYxNCAxNC4zNDVhLjQxNy40MTcgMCAwIDEtLjYyNi4zNjFsLTYuNTI0LTMuNzY2YS40Mi40MiAwIDAgMS0uMjA5LS4zNjFWOS4xMjdhLjQxNy40MTcgMCAwIDEgLjYyNi0uMzYxbDYuNTI0IDMuNzY2YS40Mi40MiAwIDAgMSAuMjA5LjM2MnptOS42MjMtMy43NjZhLjQyLjQyIDAgMCAxLS4yMDkuMzZsLTYuNTI0IDMuNzY3YS40MTcuNDE3IDAgMCAxLS42MjYtLjM2di03LjUzM2MwLS4xNS4wOC0uMjg3LjIwOS0uMzYybDYuNTI0LTMuNzY2YS40MTcuNDE3IDAgMCAxIC42MjYuMzZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjIuNTEgNi40NnYtLjAyYTEgMSAwIDAgMC0uMjctLjYzbC0uMDMtLjAzLS4wNS0uMDUtLjA2LS4wNC0uMDMtLjAyTDEyLjQ2LjEzYS45LjkgMCAwIDAtLjkyIDBsLTkuNiA1LjU0LS4wNC4wMi0uMDIuMDItLjAyLjAxLS4xNS4xNGExIDEgMCAwIDAtLjIyLjU4djExLjEyYzAgLjMyLjE4LjYzLjQ3Ljc4bDkuNiA1LjU0LjAyLjAxLjE3LjA3LjA0LjAxLjA3LjAyaC4yOGwuMDctLjAyaC4wNGwuMDctLjAzLjEtLjA1aC4wMmw5LjYtNS41NWEuOS45IDAgMCAwIC40Ny0uNzhWNi40OHpNNS4yNSA2LjA4bDYuNTQtMy43N2EuNC40IDAgMCAxIC40MiAwbDYuNTQgMy43N2EuNDIuNDIgMCAwIDEgMCAuNzNsLTYuNTQgMy43N2EuNC40IDAgMCAxLS40MiAwTDUuMjUgNi44MWEuNDIuNDIgMCAwIDEgMC0uNzNtNS42MiAxNC4zNWEuNDIuNDIgMCAwIDEtLjYzLjM2bC02LjUyLTMuNzdhLjQuNCAwIDAgMS0uMjEtLjM2VjkuMTNhLjQyLjQyIDAgMCAxIC42Mi0uMzZsNi41MyAzLjc2YS40LjQgMCAwIDEgLjIuMzZ6bTkuNjItMy43N2EuNC40IDAgMCAxLS4yLjM2bC02LjUzIDMuNzdhLjQyLjQyIDAgMCAxLS42My0uMzZWMTIuOXEwLS4yNS4yMS0uMzdsNi41My0zLjc2YS40Mi40MiAwIDAgMSAuNjIuMzZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
