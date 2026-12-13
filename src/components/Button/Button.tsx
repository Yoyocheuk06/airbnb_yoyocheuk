import { forwardRef } from "react";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "tertiary";
export type ButtonSize = "l" | "m" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  /** Figma: State=Loading (238:2168 / 238:2174) — 지속 상태이므로 prop 이다. */
  isLoading?: boolean;
  children?: ReactNode;
}

/** Figma `ellipses` asset (238:2170 / 238:2176): 36×8, r=4 circles at cx 4 / 18 / 32. */
function LoadingDots() {
  return (
    <svg
      className="ds-button__spinner"
      width="36"
      height="8"
      viewBox="0 0 36 8"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="ds-button__spinner-dot ds-button__spinner-dot--muted" cx="4" cy="4" r="4" />
      <circle className="ds-button__spinner-dot" cx="18" cy="4" r="4" />
      <circle className="ds-button__spinner-dot" cx="32" cy="4" r="4" />
    </svg>
  );
}

/** Figma `Camera alt` asset (238:2204 / 238:2210 / 238:2216 / 238:2242): 16×16, two filled paths. */
function CameraIcon() {
  return (
    <svg
      className="ds-button__icon"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g clipPath="url(#clip0_318_1999)">
        <g />
        <path
          className="ds-button__icon-glyph"
          d="M8 10.1333C9.17821 10.1333 10.1333 9.17821 10.1333 8C10.1333 6.82179 9.17821 5.86667 8 5.86667C6.82179 5.86667 5.86667 6.82179 5.86667 8C5.86667 9.17821 6.82179 10.1333 8 10.1333Z"
        />
        <path
          className="ds-button__icon-glyph"
          d="M6 1.33333L4.78 2.66667H2.66667C1.93333 2.66667 1.33333 3.26667 1.33333 4V12C1.33333 12.7333 1.93333 13.3333 2.66667 13.3333H13.3333C14.0667 13.3333 14.6667 12.7333 14.6667 12V4C14.6667 3.26667 14.0667 2.66667 13.3333 2.66667H11.22L10 1.33333H6ZM8 11.3333C6.16 11.3333 4.66667 9.84 4.66667 8C4.66667 6.16 6.16 4.66667 8 4.66667C9.84 4.66667 11.3333 6.16 11.3333 8C11.3333 9.84 9.84 11.3333 8 11.3333Z"
        />
      </g>
      <defs>
        <clipPath id="clip0_318_1999">
          <rect width="16" height="16" />
        </clipPath>
      </defs>
    </svg>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "m",
    hasIcon = false,
    isLoading = false,
    className,
    children,
    type = "button",
    disabled,
    onClick,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Figma 238:2203: the camera icon exists only in the secondary set, and 238:2221 / 238:2247 do not draw it.
  const showIcon = variant === "secondary" && hasIcon && !isLoading && !disabled;

  // Loading 은 disabled 가 아니다(포커스는 유지) — 클릭만 받지 않는다.
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (isLoading) return;
    onClick?.(event);
  };

  return (
    // type 기본값이 submit 이면 form 안의 모든 버튼이 제출 버튼이 된다.
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-button"
      disabled={disabled}
      aria-busy={isLoading ? true : undefined}
      onClick={handleClick}
      {...rest}
    >
      {showIcon && <CameraIcon />}
      {isLoading ? <LoadingDots /> : children}
    </button>
  );
});
