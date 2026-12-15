// SoundCloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmNTAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIzLjk5OSAxNC4xNjVjLS4wNTIgMS43OTYtMS42MTIgMy4xNjktMy40IDMuMTY5aC04LjE4YS42OC42OCAwIDAgMS0uNjc1LS42ODNWNy44NjJhLjc1Ljc1IDAgMCAxIC40NTItLjcyNHMuNzUtLjUxMyAyLjMzMy0uNTEzYTUuMzYgNS4zNiAwIDAgMSAyLjc2My43NTUgNS40MyA1LjQzIDAgMCAxIDIuNTcgMy41NGMuMjgyLS4wOC41NzQtLjEyMS44NjgtLjEyLjg4NCAwIDEuNzMuMzU4IDIuMzQ3Ljk5MnMuOTQ4IDEuNDkuOTIyIDIuMzczTTEwLjcyMSA4LjQyMWMuMjQ3IDIuOTguNDI3IDUuNjk3IDAgOC42NzJhLjI2NC4yNjQgMCAwIDEtLjUzIDBjLS4zOTUtMi45NDYtLjIyLTUuNzE4IDAtOC42NzJhLjI2NC4yNjQgMCAwIDEgLjUzIDBNOS4wNzIgOS40NDhjLjI4NSAyLjY1OS4zNyA0Ljk4Ni0uMDA2IDcuNjU1YS4yNzcuMjc3IDAgMCAxLS41NSAwYy0uMzMxLTIuNjMtLjI1Ni01LjAyIDAtNy42NTVhLjI3Ny4yNzcgMCAwIDEgLjU1NiAwbS0xLjY2My0uMjU3Yy4yNyAyLjcyNi4zOSA1LjE3MSAwIDcuOTA0YS4yNjYuMjY2IDAgMCAxLS41MzIgMGMtLjM4LTIuNjktLjI1Ny01LjIxIDAtNy45MDRhLjI2Ni4yNjYgMCAwIDEgLjUzMiAwbS0xLjY0Ny43N2EyNiAyNiAwIDAgMS0uMDA4IDcuMTQ3LjI3Mi4yNzIgMCAwIDEtLjU0MiAwIDI4IDI4IDAgMCAxIDAtNy4xNDcuMjc1LjI3NSAwIDAgMSAuNTUgMG0tMS42NyAxLjc2OWMuNDIxIDEuODY1LjIyOCAzLjUtLjAyOSA1LjM4OGEuMjU3LjI1NyAwIDAgMS0uNTE0IDBjLS4yMS0xLjg1OC0uMzk4LTMuNTQ5IDAtNS4zODlhLjI3Mi4yNzIgMCAwIDEgLjU0MyAwWm0tMS42NTUtLjI3M2MuMzg4IDEuODk3LjI2IDMuNTA4LS4wMSA1LjQxMi0uMDI2LjI4LS41MTQuMjgzLS41NCAwLS4yNDQtMS44NzgtLjM0Ny0zLjU0LS4wMS01LjQxMmEuMjgzLjI4MyAwIDAgMSAuNTYgMG0tMS42NjguOTExYy40IDEuMjY4LjI1NyAyLjI5Mi0uMDI2IDMuNTcyYS4yNTcuMjU3IDAgMCAxLS41MTQgMGMtLjI0MS0xLjI2Mi0uMzU0LTIuMzEyLS4wMjMtMy41NzJhLjI4My4yODMgMCAwIDEgLjU2MyAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTQuMTdhMy4zNSAzLjM1IDAgMCAxLTMuNCAzLjE2aC04LjE4YS43LjcgMCAwIDEtLjY4LS42OFY3Ljg2YS44LjggMCAwIDEgLjQ2LS43MnMuNzUtLjUxIDIuMzMtLjUxYTUuNCA1LjQgMCAwIDEgMi43Ni43NSA1LjQgNS40IDAgMCAxIDIuNTcgMy41NHEuNDMtLjEyLjg3LS4xMkEzLjI3IDMuMjcgMCAwIDEgMjQgMTQuMTdNMTAuNzIgOC40MmMuMjUgMi45OC40MyA1LjcgMCA4LjY3YS4yNi4yNiAwIDAgMS0uNTMgMGMtLjQtMi45NC0uMjItNS43MSAwLTguNjdhLjI2LjI2IDAgMCAxIC41MyAwTTkuMDcgOS40NWMuMjkgMi42Ni4zNyA0Ljk4IDAgNy42NWEuMjguMjggMCAwIDEtLjU1IDAgMzMgMzMgMCAwIDEgMC03LjY1LjI4LjI4IDAgMCAxIC41NSAwbS0xLjY2LS4yNmMuMjcgMi43My4zOSA1LjE3IDAgNy45YS4yNy4yNyAwIDAgMS0uNTMgMCAzMyAzMyAwIDAgMSAwLTcuOS4yNy4yNyAwIDAgMSAuNTMgMG0tMS42NS43N2EyNiAyNiAwIDAgMSAwIDcuMTUuMjcuMjcgMCAwIDEtLjU1IDAgMjggMjggMCAwIDEgMC03LjE1LjI4LjI4IDAgMCAxIC41NSAwTTQuMSAxMS43M2MuNDIgMS44Ni4yMyAzLjUtLjAzIDUuMzlhLjI2LjI2IDAgMCAxLS41MSAwYy0uMjEtMS44Ni0uNC0zLjU1IDAtNS40YS4yNy4yNyAwIDAgMSAuNTQgMFptLTEuNjUtLjI3Yy4zOCAxLjkuMjYgMy41LS4wMSA1LjQtLjAzLjI5LS41Mi4zLS41NCAwYTE3IDE3IDAgMCAxLS4wMS01LjQuMjguMjggMCAwIDEgLjU2IDBtLTEuNjcuOWMuNCAxLjI4LjI2IDIuMy0uMDMgMy41OGEuMjYuMjYgMCAwIDEtLjUxIDAgNy41IDcuNSAwIDAgMS0uMDItMy41Ny4yOC4yOCAwIDAgMSAuNTYgMCIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SoundcloudLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SoundCloud, brand colour #FF5500. */
export function SoundcloudLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SoundCloud", style, ...props }: SoundcloudLogoProps) {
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

export default SoundcloudLogo;
