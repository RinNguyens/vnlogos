// SoundCloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmNTAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIzLjk5OSAxNC4xNjVjLS4wNTIgMS43OTYtMS42MTIgMy4xNjktMy40IDMuMTY5aC04LjE4YS42OC42OCAwIDAgMS0uNjc1LS42ODNWNy44NjJhLjc1Ljc1IDAgMCAxIC40NTItLjcyNHMuNzUtLjUxMyAyLjMzMy0uNTEzYTUuMzYgNS4zNiAwIDAgMSAyLjc2My43NTUgNS40MyA1LjQzIDAgMCAxIDIuNTcgMy41NGMuMjgyLS4wOC41NzQtLjEyMS44NjgtLjEyLjg4NCAwIDEuNzMuMzU4IDIuMzQ3Ljk5MnMuOTQ4IDEuNDkuOTIyIDIuMzczTTEwLjcyMSA4LjQyMWMuMjQ3IDIuOTguNDI3IDUuNjk3IDAgOC42NzJhLjI2NC4yNjQgMCAwIDEtLjUzIDBjLS4zOTUtMi45NDYtLjIyLTUuNzE4IDAtOC42NzJhLjI2NC4yNjQgMCAwIDEgLjUzIDBNOS4wNzIgOS40NDhjLjI4NSAyLjY1OS4zNyA0Ljk4Ni0uMDA2IDcuNjU1YS4yNzcuMjc3IDAgMCAxLS41NSAwYy0uMzMxLTIuNjMtLjI1Ni01LjAyIDAtNy42NTVhLjI3Ny4yNzcgMCAwIDEgLjU1NiAwbS0xLjY2My0uMjU3Yy4yNyAyLjcyNi4zOSA1LjE3MSAwIDcuOTA0YS4yNjYuMjY2IDAgMCAxLS41MzIgMGMtLjM4LTIuNjktLjI1Ny01LjIxIDAtNy45MDRhLjI2Ni4yNjYgMCAwIDEgLjUzMiAwbS0xLjY0Ny43N2EyNiAyNiAwIDAgMS0uMDA4IDcuMTQ3LjI3Mi4yNzIgMCAwIDEtLjU0MiAwIDI4IDI4IDAgMCAxIDAtNy4xNDcuMjc1LjI3NSAwIDAgMSAuNTUgMG0tMS42NyAxLjc2OWMuNDIxIDEuODY1LjIyOCAzLjUtLjAyOSA1LjM4OGEuMjU3LjI1NyAwIDAgMS0uNTE0IDBjLS4yMS0xLjg1OC0uMzk4LTMuNTQ5IDAtNS4zODlhLjI3Mi4yNzIgMCAwIDEgLjU0MyAwWm0tMS42NTUtLjI3M2MuMzg4IDEuODk3LjI2IDMuNTA4LS4wMSA1LjQxMi0uMDI2LjI4LS41MTQuMjgzLS41NCAwLS4yNDQtMS44NzgtLjM0Ny0zLjU0LS4wMS01LjQxMmEuMjgzLjI4MyAwIDAgMSAuNTYgMG0tMS42NjguOTExYy40IDEuMjY4LjI1NyAyLjI5Mi0uMDI2IDMuNTcyYS4yNTcuMjU3IDAgMCAxLS41MTQgMGMtLjI0MS0xLjI2Mi0uMzU0LTIuMzEyLS4wMjMtMy41NzJhLjI4My4yODMgMCAwIDEgLjU2MyAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuOTk5IDE0LjE2NWMtLjA1MiAxLjc5Ni0xLjYxMiAzLjE2OS0zLjQgMy4xNjloLTguMThhLjY4LjY4IDAgMCAxLS42NzUtLjY4M1Y3Ljg2MmEuNzUuNzUgMCAwIDEgLjQ1Mi0uNzI0cy43NS0uNTEzIDIuMzMzLS41MTNhNS4zNiA1LjM2IDAgMCAxIDIuNzYzLjc1NSA1LjQzIDUuNDMgMCAwIDEgMi41NyAzLjU0Yy4yODItLjA4LjU3NC0uMTIxLjg2OC0uMTIuODg0IDAgMS43My4zNTggMi4zNDcuOTkycy45NDggMS40OS45MjIgMi4zNzNNMTAuNzIxIDguNDIxYy4yNDcgMi45OC40MjcgNS42OTcgMCA4LjY3MmEuMjY0LjI2NCAwIDAgMS0uNTMgMGMtLjM5NS0yLjk0Ni0uMjItNS43MTggMC04LjY3MmEuMjY0LjI2NCAwIDAgMSAuNTMgME05LjA3MiA5LjQ0OGMuMjg1IDIuNjU5LjM3IDQuOTg2LS4wMDYgNy42NTVhLjI3Ny4yNzcgMCAwIDEtLjU1IDBjLS4zMzEtMi42My0uMjU2LTUuMDIgMC03LjY1NWEuMjc3LjI3NyAwIDAgMSAuNTU2IDBtLTEuNjYzLS4yNTdjLjI3IDIuNzI2LjM5IDUuMTcxIDAgNy45MDRhLjI2Ni4yNjYgMCAwIDEtLjUzMiAwYy0uMzgtMi42OS0uMjU3LTUuMjEgMC03LjkwNGEuMjY2LjI2NiAwIDAgMSAuNTMyIDBtLTEuNjQ3Ljc3YTI2IDI2IDAgMCAxLS4wMDggNy4xNDcuMjcyLjI3MiAwIDAgMS0uNTQyIDAgMjggMjggMCAwIDEgMC03LjE0Ny4yNzUuMjc1IDAgMCAxIC41NSAwbS0xLjY3IDEuNzY5Yy40MjEgMS44NjUuMjI4IDMuNS0uMDI5IDUuMzg4YS4yNTcuMjU3IDAgMCAxLS41MTQgMGMtLjIxLTEuODU4LS4zOTgtMy41NDkgMC01LjM4OWEuMjcyLjI3MiAwIDAgMSAuNTQzIDBabS0xLjY1NS0uMjczYy4zODggMS44OTcuMjYgMy41MDgtLjAxIDUuNDEyLS4wMjYuMjgtLjUxNC4yODMtLjU0IDAtLjI0NC0xLjg3OC0uMzQ3LTMuNTQtLjAxLTUuNDEyYS4yODMuMjgzIDAgMCAxIC41NiAwbS0xLjY2OC45MTFjLjQgMS4yNjguMjU3IDIuMjkyLS4wMjYgMy41NzJhLjI1Ny4yNTcgMCAwIDEtLjUxNCAwYy0uMjQxLTEuMjYyLS4zNTQtMi4zMTItLjAyMy0zLjU3MmEuMjgzLjI4MyAwIDAgMSAuNTYzIDAiLz48L3N2Zz4K\") center / contain no-repeat";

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
