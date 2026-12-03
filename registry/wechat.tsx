// WeChat logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwN2MxNjAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguNjkxIDIuMTg4QzMuODkxIDIuMTg4IDAgNS40NzYgMCA5LjUzYzAgMi4yMTIgMS4xNyA0LjIwMyAzLjAwMiA1LjU1YS41OS41OSAwIDAgMSAuMjEzLjY2NWwtLjM5IDEuNDhjLS4wMTkuMDctLjA0OC4xNDEtLjA0OC4yMTMgMCAuMTYzLjEzLjI5NS4yOS4yOTVhLjMzLjMzIDAgMCAwIC4xNjctLjA1NGwxLjkwMy0xLjExNGEuODYuODYgMCAwIDEgLjcxNy0uMDk4IDEwLjIgMTAuMiAwIDAgMCAyLjgzNy40MDNjLjI3NiAwIC41NDMtLjAyNy44MTEtLjA1LS44NTctMi41NzguMTU3LTQuOTcyIDEuOTMyLTYuNDQ2IDEuNzAzLTEuNDE1IDMuODgyLTEuOTggNS44NTMtMS44MzgtLjU3Ni0zLjU4My00LjE5Ni02LjM0OC04LjU5Ni02LjM0OE01Ljc4NSA1Ljk5MWMuNjQyIDAgMS4xNjIuNTI5IDEuMTYyIDEuMThhMS4xNyAxLjE3IDAgMCAxLTEuMTYyIDEuMTc4QTEuMTcgMS4xNyAwIDAgMSA0LjYyMyA3LjE3YzAtLjY1MS41Mi0xLjE4IDEuMTYyLTEuMTh6bTUuODEzIDBjLjY0MiAwIDEuMTYyLjUyOSAxLjE2MiAxLjE4YTEuMTcgMS4xNyAwIDAgMS0xLjE2MiAxLjE3OCAxLjE3IDEuMTcgMCAwIDEtMS4xNjItMS4xNzhjMC0uNjUxLjUyLTEuMTggMS4xNjItMS4xOG01LjM0IDIuODY3Yy0xLjc5Ny0uMDUyLTMuNzQ2LjUxMi01LjI4IDEuNzg2LTEuNzIgMS40MjgtMi42ODcgMy43Mi0xLjc4IDYuMjIuOTQyIDIuNDUzIDMuNjY2IDQuMjI5IDYuODg0IDQuMjI5LjgyNiAwIDEuNjIyLS4xMiAyLjM2MS0uMzM2YS43Mi43MiAwIDAgMSAuNTk4LjA4MmwxLjU4NC45MjZhLjMuMyAwIDAgMCAuMTQuMDQ3Yy4xMzQgMCAuMjQtLjExMS4yNC0uMjQ3IDAtLjA2LS4wMjMtLjEyLS4wMzgtLjE3N2wtLjMyNy0xLjIzM2EuNi42IDAgMCAxLS4wMjMtLjE1Ni40OS40OSAwIDAgMSAuMjAxLS4zOThDMjMuMDI0IDE4LjQ4IDI0IDE2LjgyIDI0IDE0Ljk4YzAtMy4yMS0yLjkzMS01LjgzNy02LjY1Ni02LjA4OFY4Ljg5Yy0uMTM1LS4wMS0uMjctLjAyNy0uNDA3LS4wM3ptLTIuNTMgMy4yNzRjLjUzNSAwIC45NjkuNDQuOTY5Ljk4MmEuOTc2Ljk3NiAwIDAgMS0uOTY5Ljk4My45NzYuOTc2IDAgMCAxLS45NjktLjk4M2MwLS41NDIuNDM0LS45ODIuOTctLjk4MnptNC44NDQgMGMuNTM1IDAgLjk2OS40NC45NjkuOTgyYS45NzYuOTc2IDAgMCAxLS45NjkuOTgzLjk3Ni45NzYgMCAwIDEtLjk2OS0uOTgzYzAtLjU0Mi40MzQtLjk4Mi45NjktLjk4MiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC42OTEgMi4xODhDMy44OTEgMi4xODggMCA1LjQ3NiAwIDkuNTNjMCAyLjIxMiAxLjE3IDQuMjAzIDMuMDAyIDUuNTVhLjU5LjU5IDAgMCAxIC4yMTMuNjY1bC0uMzkgMS40OGMtLjAxOS4wNy0uMDQ4LjE0MS0uMDQ4LjIxMyAwIC4xNjMuMTMuMjk1LjI5LjI5NWEuMzMuMzMgMCAwIDAgLjE2Ny0uMDU0bDEuOTAzLTEuMTE0YS44Ni44NiAwIDAgMSAuNzE3LS4wOTggMTAuMiAxMC4yIDAgMCAwIDIuODM3LjQwM2MuMjc2IDAgLjU0My0uMDI3LjgxMS0uMDUtLjg1Ny0yLjU3OC4xNTctNC45NzIgMS45MzItNi40NDYgMS43MDMtMS40MTUgMy44ODItMS45OCA1Ljg1My0xLjgzOC0uNTc2LTMuNTgzLTQuMTk2LTYuMzQ4LTguNTk2LTYuMzQ4TTUuNzg1IDUuOTkxYy42NDIgMCAxLjE2Mi41MjkgMS4xNjIgMS4xOGExLjE3IDEuMTcgMCAwIDEtMS4xNjIgMS4xNzhBMS4xNyAxLjE3IDAgMCAxIDQuNjIzIDcuMTdjMC0uNjUxLjUyLTEuMTggMS4xNjItMS4xOHptNS44MTMgMGMuNjQyIDAgMS4xNjIuNTI5IDEuMTYyIDEuMThhMS4xNyAxLjE3IDAgMCAxLTEuMTYyIDEuMTc4IDEuMTcgMS4xNyAwIDAgMS0xLjE2Mi0xLjE3OGMwLS42NTEuNTItMS4xOCAxLjE2Mi0xLjE4bTUuMzQgMi44NjdjLTEuNzk3LS4wNTItMy43NDYuNTEyLTUuMjggMS43ODYtMS43MiAxLjQyOC0yLjY4NyAzLjcyLTEuNzggNi4yMi45NDIgMi40NTMgMy42NjYgNC4yMjkgNi44ODQgNC4yMjkuODI2IDAgMS42MjItLjEyIDIuMzYxLS4zMzZhLjcyLjcyIDAgMCAxIC41OTguMDgybDEuNTg0LjkyNmEuMy4zIDAgMCAwIC4xNC4wNDdjLjEzNCAwIC4yNC0uMTExLjI0LS4yNDcgMC0uMDYtLjAyMy0uMTItLjAzOC0uMTc3bC0uMzI3LTEuMjMzYS42LjYgMCAwIDEtLjAyMy0uMTU2LjQ5LjQ5IDAgMCAxIC4yMDEtLjM5OEMyMy4wMjQgMTguNDggMjQgMTYuODIgMjQgMTQuOThjMC0zLjIxLTIuOTMxLTUuODM3LTYuNjU2LTYuMDg4VjguODljLS4xMzUtLjAxLS4yNy0uMDI3LS40MDctLjAzem0tMi41MyAzLjI3NGMuNTM1IDAgLjk2OS40NC45NjkuOTgyYS45NzYuOTc2IDAgMCAxLS45NjkuOTgzLjk3Ni45NzYgMCAwIDEtLjk2OS0uOTgzYzAtLjU0Mi40MzQtLjk4Mi45Ny0uOTgyem00Ljg0NCAwYy41MzUgMCAuOTY5LjQ0Ljk2OS45ODJhLjk3Ni45NzYgMCAwIDEtLjk2OS45ODMuOTc2Ljk3NiAwIDAgMS0uOTY5LS45ODNjMC0uNTQyLjQzNC0uOTgyLjk2OS0uOTgyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type WechatLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** WeChat, brand colour #07C160. */
export function WechatLogo({ size = 48, variant = "icon", color = "currentColor", alt = "WeChat", style, ...props }: WechatLogoProps) {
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

export default WechatLogo;
