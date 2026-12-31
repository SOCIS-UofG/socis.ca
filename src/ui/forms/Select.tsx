interface SelectProps {
  label: string;
  options: readonly string[];
  value: string;
  onPick: (option: string) => void;
  isDisabled?: boolean;
}

export function Select({
  label,
  options,
  value,
  onPick,
  isDisabled = false,
}: SelectProps) {
  return (
    <label className="select">
      <span className="hidden">{label}</span>
      <select
        className="chip"
        value={value}
        disabled={isDisabled}
        onChange={(event) => onPick(event.target.value)}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
