import LOGO from "./logo.json";

export function Logo({ title }: { title?: string }) {
  const label = title
    ? ({ role: "img", "aria-label": title } as const)
    : { "aria-hidden": true };

  return (
    <svg viewBox={LOGO.box.join(" ")} className="logo" {...label}>
      <path d={LOGO.path} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
