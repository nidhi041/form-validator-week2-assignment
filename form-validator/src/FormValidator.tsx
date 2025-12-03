import React, { useEffect, useState } from "react";
import { useDebouncedCallback } from "./hooks/useDebouncedCallback";
import "./styles.css";

export type Rule = {
  message: string;
  test: (value: string) => boolean;
};

export type Theme = {
  errorColor?: string;
  successColor?: string;
  inputBorderRadius?: string;
  inputPadding?: string;
};

export type FormValidatorProps = {
  label?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  rules: Rule[];
  debounceMs?: number;
  showSuccess?: boolean;
  theme?: Theme;
  placeholder?: string;
};

const defaultTheme: Theme = {
  errorColor: "#e53935",
  successColor: "#2e7d32",
  inputBorderRadius: "6px",
  inputPadding: "8px 10px"
};

export const FormValidator: React.FC<FormValidatorProps> = ({
  label,
  name,
  value,
  onChange,
  rules,
  debounceMs = 300,
  showSuccess = true,
  theme = {},
  placeholder = ""
}) => {
  const mergedTheme = { ...defaultTheme, ...theme };
  const [error, setError] = useState<string>("");
  const [touched, setTouched] = useState(false);

  const runValidation = (val: string) => {
    for (const r of rules) {
      if (!r.test(val)) {
        setError(r.message);
        return;
      }
    }
    setError("");
  };

  // debounced validation to reduce frequent calls
  const debouncedValidate = useDebouncedCallback((val: string) => {
    runValidation(val);
  }, debounceMs);

  useEffect(() => {
    if (touched) {
      debouncedValidate(value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, debounceMs]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTouched(true);
    onChange(e.target.value);
    // immediate validation may be expensive; we debounce within effect
  };

  return (
    <div className="rv-field">
      {label && <label className="rv-label">{label}</label>}
      <input
        name={name}
        className="rv-input"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onBlur={() => { setTouched(true); runValidation(value); }}
        style={{
          borderColor: error ? mergedTheme.errorColor : mergedTheme.successColor,
          borderRadius: mergedTheme.inputBorderRadius,
          padding: mergedTheme.inputPadding
        }}
      />
      <div className="rv-msg-wrap">
        {error ? (
          <div className="rv-error" style={{ color: mergedTheme.errorColor }}>
            <span className="rv-error-anim">⚠</span> {error}
          </div>
        ) : showSuccess && touched && value.length > 0 ? (
          <div className="rv-success" style={{ color: mergedTheme.successColor }}>
            ✓ Looks good
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default FormValidator;
