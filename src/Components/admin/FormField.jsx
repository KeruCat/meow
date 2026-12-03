function FormField({
  id,
  label,
  required = false,
  error,
  helpText,
  className = "",
  labelClassName = "text-sm font-medium text-ink",
  children,
}) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className={labelClassName}>
          {label} {required && <span className="text-red-400">*</span>}
        </label>
      )}
      {children}
      {helpText && <p className="mt-1.5 text-xs text-ink-muted">{helpText}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
