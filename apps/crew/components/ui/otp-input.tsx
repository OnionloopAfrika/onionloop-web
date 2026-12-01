"use client";

import {
  useId,
  useRef,
  type ChangeEvent,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";

interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  containerClassName?: string;
  inputClassName?: string;
}

const OTP_LENGTH = 6;

export default function OTPInput({
  value,
  onChange,
  label = "Verification code",
  error,
  disabled = false,
  autoFocus = false,
  containerClassName = "",
  inputClassName = "",
}: OTPInputProps) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const errorId = useId();
  const digits = value.replace(/\D/g, "").slice(0, OTP_LENGTH);

  const focusInput = (index: number) => {
    inputRefs.current[index]?.focus();
  };

  const updateDigit = (index: number, digit: string) => {
    const nextDigits = digits.split("");
    const targetIndex = Math.min(index, nextDigits.length);

    if (digit) {
      if (targetIndex < nextDigits.length) {
        nextDigits[targetIndex] = digit;
      } else {
        nextDigits.push(digit);
      }
    } else if (targetIndex < nextDigits.length) {
      nextDigits.splice(targetIndex, 1);
    }

    onChange(nextDigits.slice(0, OTP_LENGTH).join(""));
    return targetIndex;
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const enteredDigits = event.target.value.replace(/\D/g, "");

    if (!enteredDigits) {
      updateDigit(index, "");
      return;
    }

    if (enteredDigits.length > 1) {
      const pastedDigits = enteredDigits.slice(0, OTP_LENGTH);
      onChange(pastedDigits);
      focusInput(Math.min(pastedDigits.length, OTP_LENGTH - 1));
      return;
    }

    const targetIndex = updateDigit(index, enteredDigits);
    if (targetIndex < OTP_LENGTH - 1) focusInput(targetIndex + 1);
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pastedDigits) return;

    event.preventDefault();
    onChange(pastedDigits);
    focusInput(Math.min(pastedDigits.length, OTP_LENGTH - 1));
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      focusInput(index - 1);
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusInput(index - 1);
    } else if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      focusInput(index + 1);
    }
  };

  return (
    <fieldset className="space-y-2" disabled={disabled}>
      {label && (
        <legend className="block text-[12px] font-semibold text-[#131313]">
          {label}
        </legend>
      )}
      <div
        role="group"
        aria-label={label || "Verification code"}
        aria-describedby={error ? errorId : undefined}
        className={`flex gap-2 ${containerClassName}`}
      >
        {Array.from({ length: OTP_LENGTH }, (_, index) => (
          <input
            key={index}
            ref={(element) => {
              inputRefs.current[index] = element;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            autoFocus={autoFocus && index === 0}
            aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
            aria-invalid={Boolean(error)}
            value={digits.charAt(index)}
            onChange={(event) => handleChange(event, index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onPaste={handlePaste}
            className={`h-12 w-12 rounded-md border bg-[#F7F7F7] p-0 text-center text-[16px] font-[500] text-[#363636] focus:outline-none focus-visible:border-[#04907E] focus-visible:ring-2 focus-visible:ring-[#04907E]/20 disabled:cursor-not-allowed disabled:bg-gray-100 ${
              error ? "border-danger" : "border-[#C7C7C7]"
            } ${inputClassName}`}
          />
        ))}
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-[12px] text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}
