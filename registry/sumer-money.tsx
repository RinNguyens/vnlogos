// Sumer Money logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjI2IDI2IDc0OCA3NDgiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ic3VtZXItbW9uZXktYSIgeDE9IjYwIiB5MT0iNTIwIiB4Mj0iNzQwIiB5Mj0iMjYwIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjQzNBNTRDIi8+PHN0b3Agb2Zmc2V0PSIwLjQ1IiBzdG9wLWNvbG9yPSIjQ0RCMjVFIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRThENzhDIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InN1bWVyLW1vbmV5LWIiIHgxPSI3NDAiIHkxPSIyODAiIHgyPSI2MCIgeTI9IjU0MCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI0MzQTU0QyIvPjxzdG9wIG9mZnNldD0iMC40NSIgc3RvcC1jb2xvcj0iI0NEQjI1RSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U4RDc4QyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9InVybCgjc3VtZXItbW9uZXktYSkiIGQ9Ik03NjggNDE2QTM3MCAzNzAgMCAwIDAgODUgMjA3QzcyIDIzMCA2NCAyNDcgNTkgMjYwUTUyIDI4MSA2NSAyOTlMMjgxLjIgNTE3LjhBMTY4IDE2OCAwIDAgMCA1MTkgNTE3LjhMNDU5IDQ1N0E4MiA4MiAwIDAgMSAzNDIgNDU3TDE1NC41MDAgMjY5LjUwMEEyODQgMjg0IDAgMCAxIDY3OS41MDAgMzM2WiIvPjxwYXRoIGQ9Ik03NjggNDE2QTM3MCAzNzAgMCAwIDAgODUgMjA3QzcyIDIzMCA2NCAyNDcgNTkgMjYwUTUyIDI4MSA2NSAyOTlMMjgxLjIgNTE3LjhBMTY4IDE2OCAwIDAgMCA1MTkgNTE3LjhMNDU5IDQ1N0E4MiA4MiAwIDAgMSAzNDIgNDU3TDE1NC41MDAgMjY5LjUwMEEyODQgMjg0IDAgMCAxIDY3OS41MDAgMzM2WiIgZmlsbD0idXJsKCNzdW1lci1tb25leS1iKSIgdHJhbnNmb3JtPSJyb3RhdGUoMTgwIDQwMCA0MDApIi8+PC9zdmc+";

export type SumerMoneyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Sumer Money, brand colour #C3A54C. */
export function SumerMoneyLogo({ size = 48, alt = "Sumer Money", style, ...props }: SumerMoneyLogoProps) {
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

export default SumerMoneyLogo;
