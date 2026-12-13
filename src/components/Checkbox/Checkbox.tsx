import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./Checkbox.css";

/** Figma `Size` of the set `Checkboxes with labels` (209:1419). The box stays 24×24 in both;
    only the label size changes. */
export type CheckboxSize = "medium" | "small";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Figma: Size */
  size?: CheckboxSize;
  /** The text next to the box: 208:3772 (16px) or 213:1749 (12px at Size=Small). */
  label?: string;
  /** Figma: Sub Text=On — the 14px second line (208:3773). Omitting it renders the Sub Text=Off row. */
  description?: string;
  /** Fallback for `label`, kept from the starter part. */
  children?: ReactNode;
}

/**
 * The white check glyph of Figma's checked-box asset (3af58853… / 222c159b…, `Check` group).
 * The ink square around it is the input's own `:checked` fill, so only the glyph is drawn here.
 */
function CheckGlyph() {
  return (
    <svg
      className="ds-checkbox__check"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="ds-checkbox__check-glyph"
        d="M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z"
      />
    </svg>
  );
}

/**
 * A checkbox for turning one option on or off: Figma `Checkboxes with labels` 209:1419.
 *
 * The native `input[type=checkbox]` is the 24×24 box itself, so the browser keeps the keyboard (Space),
 * form submission and screen-reader behaviour; Hover and Focus are CSS pseudo-states, never props (plan §8).
 * Figma declares no Disabled variant, so `disabled` stays purely native.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { size = "medium", label, description, className, children, id: idProp, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const text = label ?? children;

  const classes = [
    "ds-checkbox",
    size === "small" && "ds-checkbox--small",
    description && "ds-checkbox--with-description",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} data-testid="ds-checkbox">
      <span className="ds-checkbox__control">
        <input ref={ref} id={id} type="checkbox" className="ds-checkbox__field" {...rest} />
        <CheckGlyph />
      </span>
      {text || description ? (
        <label className="ds-checkbox__text" htmlFor={id}>
          {text ? <span className="ds-checkbox__label">{text}</span> : null}
          {description ? <span className="ds-checkbox__description">{description}</span> : null}
        </label>
      ) : null}
    </div>
  );
});
