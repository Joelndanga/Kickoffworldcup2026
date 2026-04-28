type FlagProps = {
  code: string;
  name: string;
  size?: number;
  className?: string;
  rounded?: boolean;
};

/**
 * Real country flag rendered from flagcdn.com SVG sprites.
 * `code` should be the lowercase ISO 3166-1 alpha-2 code (e.g. "us", "br").
 * Use "gb-eng", "gb-sct", "gb-wls", "gb-nir" for UK home nations.
 */
export function Flag({ code, name, size = 24, className = "", rounded = true }: FlagProps) {
  const w = size;
  const h = Math.round(size * 0.75);
  return (
    <img
      src={`https://flagcdn.com/w160/${code}.png`}
      srcSet={`https://flagcdn.com/w320/${code}.png 2x`}
      width={w}
      height={h}
      alt={`${name} flag`}
      loading="lazy"
      className={`inline-block object-cover shadow-sm ring-1 ring-black/10 ${rounded ? "rounded-sm" : ""} ${className}`}
      style={{ width: w, height: h }}
    />
  );
}
