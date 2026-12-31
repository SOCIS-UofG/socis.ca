import { useId } from "react";

export interface FieldProps {
  name: string;
  label: string;
  value: string;
  onType: (value: string) => void;
  type?: "text" | "date" | "time" | "email" | "password" | "search";
  hint?: string;
  minLength?: number;
  maxLength?: number;
  /** Tells password managers what this is. */
  autoComplete?: string;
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
  minLength,
  maxLength,
  autoComplete = "off",
  isLong = false,
  isRequired = false,
  isLocked = false,
}: FieldProps) {
  const id = useId();
  const shared = {
    id,
    name,
    value,
    minLength,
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
          autoComplete={autoComplete}
          onChange={(event) => onType(event.target.value)}
        />
      )}
    </div>
  );
}
