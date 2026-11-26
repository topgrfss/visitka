export type BackdropVariant =
  | "hero"
  | "blueprint"
  | "matrix"
  | "contour"
  | "bloom"
  | "horizon";

interface BackdropProps {
  variant: BackdropVariant;
  numeral?: string;
}

export default function Backdrop({ variant, numeral }: BackdropProps) {
  return (
    <div className="section-backdrop" data-variant={variant} aria-hidden="true">
      {numeral ? <span>{numeral}</span> : null}
    </div>
  );
}
