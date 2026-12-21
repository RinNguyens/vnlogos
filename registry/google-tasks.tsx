// Google Tasks logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAxOTIgMTkyIj48dGl0bGU+R29vZ2xlIFRhc2tzPC90aXRsZT48ZyBjbGlwLXBhdGg9InVybCgjZ29vZ2xlLXRhc2tzLWIpIj48cmVjdCB3aWR0aD0iMTUyIiBoZWlnaHQ9IjEzMCIgeD0iMjAiIHk9IjUyIiBmaWxsPSIjYmJlMmZmIiByeD0iNjUiLz48cmVjdCB3aWR0aD0iMTcyIiBoZWlnaHQ9IjE1MiIgeD0iMTAiIHk9IjE0IiBmaWxsPSIjMzE4NmZmIiByeD0iNzQiLz48bWFzayBpZD0iZ29vZ2xlLXRhc2tzLWEiIHdpZHRoPSIxNzIiIGhlaWdodD0iMTUyIiB4PSIxMCIgeT0iMTQiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHN0eWxlPSJtYXNrLXR5cGU6YWxwaGEiPjxyZWN0IHdpZHRoPSIxNzIiIGhlaWdodD0iMTUyIiB4PSIxMCIgeT0iMTQiIGZpbGw9IiNmZmYiIHJ4PSI3NCIvPjwvbWFzaz48ZyBmaWx0ZXI9InVybCgjZ29vZ2xlLXRhc2tzLWUpIiBtYXNrPSJ1cmwoI2dvb2dsZS10YXNrcy1hKSI+PHJlY3Qgd2lkdGg9IjE1MiIgaGVpZ2h0PSIxMzAiIHg9IjIwIiB5PSI1MiIgZmlsbD0idXJsKCNnb29nbGUtdGFza3MtZCkiIHJ4PSI2NSIvPjwvZz48ZyBjbGlwLXBhdGg9InVybCgjZ29vZ2xlLXRhc2tzLWMpIj48cGF0aCBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIxMiIgZD0ibTYxIDkwIDIyLjE3MiAyMi4xNzJhNCA0IDAgMCAwIDUuNjU2IDBMMTM4IDYzIi8+PC9nPjwvZz48ZGVmcz48Y2xpcFBhdGggaWQ9Imdvb2dsZS10YXNrcy1iIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMCAwaDE5MnYxOTJIMHoiLz48L2NsaXBQYXRoPjxjbGlwUGF0aCBpZD0iZ29vZ2xlLXRhc2tzLWMiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik00NCAzOGgxMDR2MTA0SDQ0eiIvPjwvY2xpcFBhdGg+PGxpbmVhckdyYWRpZW50IGlkPSJnb29nbGUtdGFza3MtZCIgeDE9Ijk2IiB4Mj0iMTAwLjY0IiB5MT0iMTY2LjkiIHkyPSI2Ny4yNSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iLjAxIiBzdG9wLWNvbG9yPSIjYTlhOGZmIi8+PHN0b3Agb2Zmc2V0PSIuNzkiIHN0b3AtY29sb3I9IiNhOWE4ZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjwvbGluZWFyR3JhZGllbnQ+PGZpbHRlciBpZD0iZ29vZ2xlLXRhc2tzLWUiIHdpZHRoPSIxNzYiIGhlaWdodD0iMTU0IiB4PSI4IiB5PSI0MCIgY29sb3ItaW50ZXJwb2xhdGlvbi1maWx0ZXJzPSJzUkdCIiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiPjxmZUZsb29kIGZsb29kLW9wYWNpdHk9IjAiIHJlc3VsdD0iQmFja2dyb3VuZEltYWdlRml4Ii8+PGZlQmxlbmQgaW49IlNvdXJjZUdyYXBoaWMiIGluMj0iQmFja2dyb3VuZEltYWdlRml4IiByZXN1bHQ9InNoYXBlIi8+PGZlR2F1c3NpYW5CbHVyIHJlc3VsdD0iZWZmZWN0MV9mb3JlZ3JvdW5kQmx1cl8zNzYwMV85OTc2IiBzdGREZXZpYXRpb249IjYiLz48L2ZpbHRlcj48L2RlZnM+PC9zdmc+Cg==";

export type GoogleTasksLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Google Tasks, brand colour #3186FF. */
export function GoogleTasksLogo({ size = 48, alt = "Google Tasks", style, ...props }: GoogleTasksLogoProps) {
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

export default GoogleTasksLogo;
