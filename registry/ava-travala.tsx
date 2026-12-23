// AVA (Travala) logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBkPSJNMTI1IDBhMTI1IDEyNSAwIDEgMCAwIDI1MCAxMjUgMTI1IDAgMCAwIDAtMjUwbTEwNyAxMDEuM2MtNiAzLjgtMjAgMTEuMy00NS4xIDE2LjUgOC4xLTMzLjIgOS02MCA4LjItNzYuOWExMTAgMTEwIDAgMCAxIDM2LjkgNjAuNG0tNTQgMTE5LjVxLTE5IDEwLjYtNDEuNiAxMy4yYzguMi0xMS43IDI0LTM3LjQgMzkuNy04MS4yYTIyMSAyMjEgMCAwIDEgMiA2OG0tMTA0LjMtNjhhMzM5IDMzOSAwIDAgMCAzOS43IDgxLjJxLTIyLjYtMi41LTQxLjYtMTMuMmMtLjktNS4zLTQuMy0zMC45IDItNjhNNzEuMyAyOS41YTEwOSAxMDkgMCAwIDEgMzkuMi0xMy4xIDM1NiAzNTYgMCAwIDAtMzYuNyA3Ni45Yy01LjItMzEtMy43LTU0LTIuNS02My44bTEwNC45IDYzLjhhMzU2IDM1NiAwIDAgMC0zNi43LTc3cTIxLjIgMyAzOS4yIDEzLjJjMS4yIDkuOSAyLjcgMzIuOC0yLjUgNjMuOE0xMjUgMjIzLjVjLTguNC0xMi4yLTI0LjYtMzkuNC00MC4xLTg2bC0uMi0uN2EzNjYgMzY2IDAgMCAwIDgwLjcgMGwtLjMuOGEzNDggMzQ4IDAgMCAxLTQwLjEgODUuOU04MSAxMjAuOGwzLjktMTIuM2EzNDkgMzQ5IDAgMCAxIDQwLjEtODZxMy43IDUuMyA4LjggMTQuMWEzOTQgMzk0IDAgMCAxIDM1LjEgODQuMiAzMzQgMzM0IDAgMCAxLTQ0IDIuN3EtMjUgMC00My44LTIuN001NSA0MC44Yy0uOCAxNyAwIDQzLjkgOC4yIDc3YTE1MiAxNTIgMCAwIDEtNDUuMy0xNS43IDExMCAxMTAgMCAwIDEgMzctNjEuMk0xNS40IDEyNWwuMi02LjVjOS41IDQuNyAyNC41IDEwLjYgNDYuMyAxNC45YTI2NiAyNjYgMCAwIDAtNi44IDc1LjlBMTA5IDEwOSAwIDAgMSAxNS40IDEyNU0xOTUgMjA5LjNjMS0xNS43LjktNDIuNC02LjgtNzZhMTY3IDE2NyAwIDAgMCA0Ni4yLTE1LjVsLjMgNy4yYzAgMzMuOS0xNS41IDY0LjItMzkuNyA4NC4zIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMjUgMGExMjUgMTI1IDAgMSAwIDAgMjUwIDEyNSAxMjUgMCAwIDAgMC0yNTBtMTA3IDEwMS4zYy02IDMuOC0yMCAxMS4zLTQ1LjEgMTYuNSA4LjEtMzMuMiA5LTYwIDguMi03Ni45YTExMCAxMTAgMCAwIDEgMzYuOSA2MC40bS01NCAxMTkuNXEtMTkgMTAuNi00MS42IDEzLjJjOC4yLTExLjcgMjQtMzcuNCAzOS43LTgxLjJhMjIxIDIyMSAwIDAgMSAyIDY4bS0xMDQuMy02OGEzMzkgMzM5IDAgMCAwIDM5LjcgODEuMnEtMjIuNi0yLjUtNDEuNi0xMy4yYy0uOS01LjMtNC4zLTMwLjkgMi02OE03MS4zIDI5LjVhMTA5IDEwOSAwIDAgMSAzOS4yLTEzLjEgMzU2IDM1NiAwIDAgMC0zNi43IDc2LjljLTUuMi0zMS0zLjctNTQtMi41LTYzLjhtMTA0LjkgNjMuOGEzNTYgMzU2IDAgMCAwLTM2LjctNzdxMjEuMiAzIDM5LjIgMTMuMmMxLjIgOS45IDIuNyAzMi44LTIuNSA2My44TTEyNSAyMjMuNWMtOC40LTEyLjItMjQuNi0zOS40LTQwLjEtODZsLS4yLS43YTM2NiAzNjYgMCAwIDAgODAuNyAwbC0uMy44YTM0OCAzNDggMCAwIDEtNDAuMSA4NS45TTgxIDEyMC44bDMuOS0xMi4zYTM0OSAzNDkgMCAwIDEgNDAuMS04NnEzLjcgNS4zIDguOCAxNC4xYTM5NCAzOTQgMCAwIDEgMzUuMSA4NC4yIDMzNCAzMzQgMCAwIDEtNDQgMi43cS0yNSAwLTQzLjgtMi43TTU1IDQwLjhjLS44IDE3IDAgNDMuOSA4LjIgNzdhMTUyIDE1MiAwIDAgMS00NS4zLTE1LjcgMTEwIDExMCAwIDAgMSAzNy02MS4yTTE1LjQgMTI1bC4yLTYuNWM5LjUgNC43IDI0LjUgMTAuNiA0Ni4zIDE0LjlhMjY2IDI2NiAwIDAgMC02LjggNzUuOUExMDkgMTA5IDAgMCAxIDE1LjQgMTI1TTE5NSAyMDkuM2MxLTE1LjcuOS00Mi40LTYuOC03NmExNjcgMTY3IDAgMCAwIDQ2LjItMTUuNWwuMyA3LjJjMCAzMy45LTE1LjUgNjQuMi0zOS43IDg0LjMiLz48L3N2Zz4K\") center / contain no-repeat";

export type AvaTravalaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AVA (Travala), brand colour #000000. */
export function AvaTravalaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AVA (Travala)", style, ...props }: AvaTravalaLogoProps) {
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

export default AvaTravalaLogo;
