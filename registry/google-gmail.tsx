// Gmail logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNCI+PHRpdGxlPkdtYWlsPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Imdvb2dsZS1nbWFpbC1hIiB4MT0iMTY1IiB4Mj0iMTY1IiB5MT0iNDQiIHkyPSIxNjYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjNjBkNjczIi8+PHN0b3Agb2Zmc2V0PSIuMTciIHN0b3AtY29sb3I9IiM0MmM4NjgiLz48c3RvcCBvZmZzZXQ9Ii4zOSIgc3RvcC1jb2xvcj0iIzBlYmM1ZiIvPjxzdG9wIG9mZnNldD0iLjYyIiBzdG9wLWNvbG9yPSIjMDBhOWJiIi8+PHN0b3Agb2Zmc2V0PSIuODYiIHN0b3AtY29sb3I9IiMzYzkwZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMzMTg2ZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iZ29vZ2xlLWdtYWlsLWIiIHgxPSI4IiB4Mj0iMTg0IiB5MT0iNDYuMTMiIHkyPSI0Ni4xMyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iLjA4IiBzdG9wLWNvbG9yPSIjZmY2M2EwIi8+PHN0b3Agb2Zmc2V0PSIuMyIgc3RvcC1jb2xvcj0iI2ZjNDEzZCIvPjxzdG9wIG9mZnNldD0iLjUiIHN0b3AtY29sb3I9IiNmYzQxM2QiLz48c3RvcCBvZmZzZXQ9Ii42NSIgc3RvcC1jb2xvcj0iI2ZjNDEzZCIvPjxzdG9wIG9mZnNldD0iLjcyIiBzdG9wLWNvbG9yPSIjZmM1YzMwIi8+PHN0b3Agb2Zmc2V0PSIuODYiIHN0b3AtY29sb3I9IiNmZWIxMGMiLz48c3RvcCBvZmZzZXQ9Ii45MSIgc3RvcC1jb2xvcj0iI2ZlYzcwMCIvPjxzdG9wIG9mZnNldD0iLjk2IiBzdG9wLWNvbG9yPSIjZmZkYjBmIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNnb29nbGUtZ21haWwtYSkiIGQ9Ik0xNDYgNDRoMzh2MTEwYzAgNi42MjctNS4zNzMgMTItMTIgMTJoLTIwYTYgNiAwIDAgMS02LTZ6IiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMTEuNjM2IC0zNy44MTgpc2NhbGUoMS40NTQ1NCkiLz48cGF0aCBmaWxsPSIjZmM0MTNkIiBkPSJNNTUuMjczIDI2LjE4MkgwdjE2MGMwIDkuNjM5IDcuODE2IDE3LjQ1NCAxNy40NTUgMTcuNDU0aDI5LjA5YTguNzI3IDguNzI3IDAgMCAwIDguNzI4LTguNzI3eiIvPjxwYXRoIGZpbGw9InVybCgjZ29vZ2xlLWdtYWlsLWIpIiBkPSJNMzkuMjI2IDMwLjQ1NmMtOC4wMzMtNi43NTItMjAuMDE4LTUuNzE0LTI2Ljc3IDIuMzE5LTYuNzUyIDguMDMyLTUuNzE0IDIwLjAxNyAyLjMxOSAyNi43N2w3Ni4wNzggNjMuOTQ5YTggOCAwIDAgMCAxMC4yOTUgMGw3Ni4wNzgtNjMuOTVjOC4wMzItNi43NTIgOS4wNy0xOC43MzcgMi4zMTgtMjYuNzctNi43NTItOC4wMzItMTguNzM3LTkuMDctMjYuNzY5LTIuMzE4TDk2IDc4LjE4eiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTExLjYzNiAtMzcuODE4KXNjYWxlKDEuNDU0NTQpIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgNS40NTd2MTMuOTA5YzAgLjkwNC0uNzMyIDEuNjM2LTEuNjM2IDEuNjM2aC0zLjgxOVYxMS43M0wxMiAxNi42NGwtNi41NDUtNC45MXY5LjI3M0gxLjYzNkExLjYzNiAxLjYzNiAwIDAgMSAwIDE5LjM2NlY1LjQ1N2MwLTIuMDIzIDIuMzA5LTMuMTc4IDMuOTI3LTEuOTY0TDUuNDU1IDQuNjQgMTIgOS41NDhsNi41NDUtNC45MSAxLjUyOC0xLjE0NUMyMS42OSAyLjI4IDI0IDMuNDM0IDI0IDUuNDU3Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GoogleGmailLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Gmail, brand colour #EA4335. */
export function GoogleGmailLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Gmail", style, ...props }: GoogleGmailLogoProps) {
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

export default GoogleGmailLogo;
