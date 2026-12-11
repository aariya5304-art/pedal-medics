// Label + control + error. `as` can be 'input', 'select' or 'textarea'.
function FormField({ id, label, error, as: Control = 'input', ...props }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Control id={id} name={id} aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined} {...props} />
      <p className="error field-error" id={`${id}-error`} aria-live="polite">{error ?? ''}</p>
    </div>
  )
}

export default FormField
