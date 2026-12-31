import { useId } from "react";

export interface FieldProps {
  name: string;
  label: string;
  value: string;
  onType: (value: string) => void;
  type?: "text" | "date" | "time" | "email" | "search";
  hint?: string;
  maxLength?: number;
  isLong?: boolean;
  isRequired?: boolean;
  isLocked?: boolean;
}

const LONG_ROWS = 3;

export function Field({
  name,
  label,
  value,
  onType,
  type = "text",
  hint,
  maxLength,
  isLong = false,
  isRequired = false,
  isLocked = false,
}: FieldProps) {
  const id = useId();
  const shared = {
    id,
    name,
    value,
    maxLength,
    placeholder: hint,
    required: isRequired,
    readOnly: isLocked,
  };

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {isLong ? (
        <textarea
          {...shared}
          rows={LONG_ROWS}
          onChange={(event) => onType(event.target.value)}
        />
      ) : (
        <input
          {...shared}
          type={type}
          autoComplete="off"
          onChange={(event) => onType(event.target.value)}
        />
      )}
    </div>
  );
}
