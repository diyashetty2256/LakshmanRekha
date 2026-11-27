export default function InputField({
  label,
  id,
  error,
  hint,
  icon,
  action,
  className = "",
  ...inputProps
}) {
  const messageId = `${id}-message`;

  return (
    <div className={`sr-field ${className}`.trim()}>
      <label className="sr-field__label" htmlFor={id}>{label}</label>
      <div className={`sr-field__control${error ? " sr-field__control--error" : ""}`}>
        {icon && <span className="sr-field__icon" aria-hidden="true">{icon}</span>}
        <input
          id={id}
          className="sr-field__input"
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? messageId : undefined}
          {...inputProps}
        />
        {action && <span className="sr-field__action">{action}</span>}
      </div>
      {(error || hint) && (
        <span
          className={`sr-field__message${error ? " sr-field__message--error" : ""}`}
          id={messageId}
          role={error ? "alert" : undefined}
        >
          {error || hint}
        </span>
      )}
    </div>
  );
}
