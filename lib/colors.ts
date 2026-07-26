// Static color-class maps so Tailwind's JIT picks up the literals.
export const TINT: Record<string, string> = {
  blue: "bg-blue/12 text-blue",
  green: "bg-green/12 text-green",
  orange: "bg-orange/12 text-orange",
  purple: "bg-purple/12 text-purple",
  pink: "bg-pink/12 text-pink",
  teal: "bg-teal/12 text-teal",
  amber: "bg-amber/15 text-amber",
  indigo: "bg-indigo/12 text-indigo",
  primary: "bg-primary/12 text-primary",
};

export const TEXT: Record<string, string> = {
  blue: "text-blue",
  green: "text-green",
  orange: "text-orange",
  purple: "text-purple",
  pink: "text-pink",
  teal: "text-teal",
  amber: "text-amber",
  indigo: "text-indigo",
  primary: "text-primary",
};

// solid (non-opacity) backgrounds, e.g. for progress bars
export const BAR: Record<string, string> = {
  blue: "bg-blue",
  green: "bg-green",
  orange: "bg-orange",
  purple: "bg-purple",
  pink: "bg-pink",
  teal: "bg-teal",
  amber: "bg-amber",
  indigo: "bg-indigo",
  primary: "bg-primary",
};

export const STROKE: Record<string, string> = {
  blue: "stroke-blue",
  green: "stroke-green",
  orange: "stroke-orange",
  purple: "stroke-purple",
  pink: "stroke-pink",
  teal: "stroke-teal",
  amber: "stroke-amber",
  indigo: "stroke-indigo",
  primary: "stroke-primary",
};
