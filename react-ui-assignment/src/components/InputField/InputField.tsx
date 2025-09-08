import React, { useState } from "react";

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  // Optional features
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  theme?: "light" | "dark";
}

const sizeClasses = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-2 text-base",
  lg: "px-4 py-3 text-lg",
};


const themeClasses = {
  light: {
    filled: "bg-gray-100 border-gray-300 text-gray-900",
    outlined: "border-gray-400 text-gray-900",
    ghost: "text-gray-900",
    label: "text-gray-700",
    helper: "text-gray-500",
    error: "text-red-500",
    focus: "focus:ring-blue-500 focus:border-blue-500",
  },
  dark: {
    filled: "bg-gray-700 border-gray-600 text-white",
    outlined: "border-gray-500 text-white",
    ghost: "text-white",
    label: "text-gray-300",
    helper: "text-gray-400",
    error: "text-red-400",
    focus: "focus:ring-blue-400 focus:border-blue-400",
  },
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = "outlined",
  size = "md",
  showClearButton = false,
  showPasswordToggle = false,
  theme = "light",
}) => {
  const [inputValue, setInputValue] = useState(value || "");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (onChange) onChange(e);
  };

  const handleClear = () => {
    setInputValue("");
    if (onChange) {
      const event = {
        target: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange(event);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const currentType = showPasswordToggle && showPassword ? "text" : "password";
  const currentTheme = themeClasses[theme];
  const isDisabled = disabled || loading;

  return (
    <div className="flex flex-col w-full gap-1">
      {label && (
        <label className={`text-sm font-medium ${currentTheme.label}`}>
          {label}
        </label>
      )}

      <div className="relative">
        <input
          type={showPasswordToggle ? currentType : "text"}
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={isDisabled}
          className={`rounded-md focus:outline-none focus:ring-2 w-full transition-colors
            ${sizeClasses[size]} 
            ${variant === "filled" ? currentTheme.filled : ""}
            ${variant === "outlined" ? currentTheme.outlined : ""}
            ${variant === "ghost" ? currentTheme.ghost : ""}
            ${invalid ? "border-red-500 focus:ring-red-500" : currentTheme.focus}
            ${isDisabled ? "bg-gray-200 cursor-not-allowed opacity-50" : ""}
            ${loading ? "pr-10" : ""}
            ${showClearButton && inputValue ? "pr-20" : ""}
            ${showPasswordToggle ? "pr-20" : ""}
          `}
        />

        {/* Loading Spinner */}
        {loading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-blue-500"></div>
          </div>
        )}

        {/* Clear Button */}
        {showClearButton && inputValue && !loading && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
            aria-label="Clear input"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Password Toggle */}
        {showPasswordToggle && !loading && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        )}
      </div>

      {invalid && errorMessage ? (
        <span className={`text-sm ${currentTheme.error}`}>
          {errorMessage}
        </span>
      ) : (
        helperText && (
          <span className={`text-xs ${currentTheme.helper}`}>
            {helperText}
          </span>
        )
      )}
    </div>
  );
};
