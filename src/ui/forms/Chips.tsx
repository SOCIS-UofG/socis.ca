interface ChipsProps<T extends string> {
  label: string;
  options: readonly T[];
  picked: T;
  onPick: (option: T) => void;
}

/** Buttons where one is picked. */
export function Chips<T extends string>({
  label,
  options,
  picked,
  onPick,
}: ChipsProps<T>) {
  return (
    <div className="row chips" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="chip"
          aria-pressed={option === picked}
          onClick={() => onPick(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
