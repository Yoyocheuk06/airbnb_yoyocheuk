import { forwardRef, useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./Dropdown.css";
import { useText } from "../../lib/i18n";

export type DropdownType = "default" | "inline";
export type DropdownSize = "sm" | "md" | "lg";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

// div 의 defaultValue 는 string | number | readonly string[] 이라 우리 string 과 충돌한다.
export interface DropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Figma: Type */
  type?: DropdownType;
  /** Figma: Size */
  size?: DropdownSize;
  /** Figma: Disabled */
  disabled?: boolean;
  /** Figma: Invalid */
  invalid?: boolean;
  /** Figma: Label=On (233:1857) — the label line sits inside the field box, above the value. */
  label?: string;
  /** Figma: Icon=On (233:1858) — the 40×29 card icon before the text. */
  hasIcon?: boolean;
  /** Figma: State=Loading (233:1853 / 233:1863 / 233:1860) — 지속 상태이므로 prop 이다. */
  isLoading?: boolean;
  items?: DropdownOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  helperText?: string;
  /** Not named onSelect, because onSelect is already a native DOM event and can't be used. */
  onValueChange?: (value: string) => void;
  children?: ReactNode;
}

/** Figma `Icon` asset (233:1756 …): 16×16, one stroked path. */
function ChevronIcon() {
  return (
    <svg
      className="ds-dropdown__chevron"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.66667 6L8 11.3333L13.3333 6"
        stroke="currentColor"
        strokeWidth="1.77778"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/** Figma `CC icon` asset (233:1743): a 40×29 box inside a 42×31 source, so the 2px strokes overflow. */
function CardIcon() {
  return (
    <svg
      className="ds-dropdown__cc"
      width="40"
      height="29"
      viewBox="1 1 40 29"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="40" height="29" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <line x1="2" y1="7" x2="40" y2="7" stroke="currentColor" strokeWidth="2" />
      <circle cx="32" cy="25" r="1" fill="currentColor" />
      <circle cx="36.0012" cy="25.0009" r="0.999835" fill="currentColor" />
    </svg>
  );
}

/** Figma `ellipses` asset (233:1736 / 1689 / 1849): 36×8, r=4 circles at cx 4 / 18 / 32. */
function LoadingDots() {
  return (
    <svg
      className="ds-dropdown__dots"
      width="36"
      height="8"
      viewBox="0 0 36 8"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="ds-dropdown__dot ds-dropdown__dot--start" cx="4" cy="4" r="4" />
      <circle className="ds-dropdown__dot" cx="18" cy="4" r="4" />
      <circle className="ds-dropdown__dot ds-dropdown__dot--end" cx="32" cy="4" r="4" />
    </svg>
  );
}

/** Figma `done` asset (233:1903): 24×24, one filled path — marks the row that is already picked. */
function CheckIcon() {
  return (
    <svg
      className="ds-dropdown__check"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g clipPath="url(#clip0_333_2469)">
        <path
          d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.7C20.69 7.31 20.69 6.69 20.3 6.3C19.91 5.91 19.29 5.91 18.9 6.3L9 16.2Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_333_2469">
          <rect width="24" height="24" />
        </clipPath>
      </defs>
    </svg>
  );
}

/**
 * A custom-built dropdown for picking one option.
 *
 * Follows the WAI-ARIA combobox + listbox pattern. If a native `select` can do the job, use `Select` —
 * the native one works much better on mobile. Use this one only when the options need formatting.
 *
 * Focus stays on the trigger, and `aria-activedescendant` points to the active option.
 * If focus moved to each option, screen readers would announce it as if you had left the list.
 */
export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(function Dropdown(
  { type = "default", size = "md", disabled = false, invalid = false, label, hasIcon = false, isLoading = false, items = [], value, defaultValue, placeholder: placeholderProp, helperText, onValueChange, className, children, ...rest },
  ref,
) {
  const t = useText();
  const placeholder = placeholderProp ?? t.selectPlaceholder;
  const base = useId();
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue ?? "");
  const [activeIndex, setActiveIndex] = useState(-1);
  const root = useRef<HTMLDivElement | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  const selected = value ?? inner;
  const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
  const current = items.find((o) => o.value === selected);
  // Figma 233:1853: while loading the field shows only the dots, so there is nothing to open.
  const listOpen = open && !isLoading;

  // 로딩이 시작되면 열려 있던 목록을 닫는다.
  useEffect(() => {
    if (isLoading) setOpen(false);
  }, [isLoading]);

  const choose = (index: number) => {
    const option = items[index];
    if (!option || option.disabled) return;
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    setOpen(false);
    trigger.current?.focus();
  };

  // 233:1899 — 열리면 이미 고른 행이 활성 행이 된다(없으면 첫 번째 usable 항목).
  // 마우스로 열 때와 키보드로 열 때가 같아야 aria-activedescendant 도 맞는다.
  const openList = () => {
    const start = items.findIndex((o) => o.value === selected);
    setActiveIndex(start >= 0 ? start : (usable[0] ?? -1));
    setOpen(true);
  };

  // 바깥을 누르면 닫는다. 열려 있을 때만 듣는다.
  useEffect(() => {
    if (!listOpen) return undefined;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [listOpen]);

  const move = (delta: number) => {
    if (!usable.length) return;
    const at = usable.indexOf(activeIndex);
    const next = at === -1 ? usable[0] : usable[(at + delta + usable.length) % usable.length];
    if (next !== undefined) setActiveIndex(next);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || isLoading) return;
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openList();
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Home") { e.preventDefault(); setActiveIndex(usable[0] ?? -1); }
    else if (e.key === "End") { e.preventDefault(); setActiveIndex(usable[usable.length - 1] ?? -1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(activeIndex); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
  };

  const classes = [
    "ds-dropdown",
    `ds-dropdown--${type}`,
    `ds-dropdown--${size}`,
    hasIcon && "ds-dropdown--hasicon",
    label && "ds-dropdown--labelled",
    isLoading && "ds-dropdown--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const listId = `${base}-list`;
  const labelId = `${base}-label`;
  const helpId = `${base}-help`;

  return (
    <div ref={ref} className={classes} data-testid="ds-dropdown" aria-disabled={disabled || undefined} {...rest}>
      <div ref={root} className="ds-dropdown__field">
        <button
          type="button"
          ref={trigger}
          className="ds-dropdown__trigger"
          role="combobox"
          aria-expanded={listOpen}
          aria-haspopup="listbox"
          aria-controls={listId}
          aria-labelledby={label ? labelId : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={helperText ? helpId : undefined}
          aria-activedescendant={listOpen && activeIndex >= 0 ? `${base}-o-${activeIndex}` : undefined}
          aria-busy={isLoading || undefined}
          disabled={disabled}
          // Loading 은 disabled 가 아니다(포커스는 유지) — 클릭만 받지 않는다.
          onClick={() => {
            if (isLoading) return;
            if (open) setOpen(false);
            else openList();
          }}
          onKeyDown={onKeyDown}
        >
          {isLoading ? (
            <LoadingDots />
          ) : (
            <>
              {hasIcon ? <CardIcon /> : null}
              <span className="ds-dropdown__text">
                {label ? (
                  <span id={labelId} className="ds-dropdown__label">
                    {label}
                  </span>
                ) : null}
                <span className={current ? "ds-dropdown__value" : "ds-dropdown__placeholder"}>
                  {current?.label ?? placeholder}
                </span>
              </span>
              <ChevronIcon />
            </>
          )}
        </button>

        <ul id={listId} role="listbox" className="ds-dropdown__list" aria-labelledby={label ? labelId : undefined} hidden={!listOpen}>
          {items.map((option, i) => (
            <li
              key={option.value}
              id={`${base}-o-${i}`}
              role="option"
              className="ds-dropdown__option"
              aria-selected={option.value === selected}
              aria-disabled={option.disabled || undefined}
              data-active={i === activeIndex || undefined}
              // 포커스를 옮기지 않으므로 mousedown 으로 처리한다(blur 보다 먼저 일어난다).
              onMouseDown={(e) => { e.preventDefault(); choose(i); }}
              onMouseEnter={() => setActiveIndex(i)}
            >
              {/* 233:1907 / 233:1929 — the rows carry the field's card icon (계획 Q-11). */}
              {hasIcon ? <CardIcon /> : null}
              <span className="ds-dropdown__option-label">{option.label}</span>
              {option.value === selected ? <CheckIcon /> : null}
            </li>
          ))}
        </ul>
      </div>
      {helperText ? (
        <span id={helpId} className={invalid ? "ds-dropdown__help ds-dropdown__help--invalid" : "ds-dropdown__help"}>
          {helperText}
        </span>
      ) : null}
      {children}
    </div>
  );
});
