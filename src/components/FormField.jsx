export default function FormField({
  id,
  label,
  error,
  children,
  type = 'text',
  value,
  onChange,
  ...props
}) {
  const attributes = {
    id,
    name: id,
    value,
    onChange: (e) => onChange(id, e.target.value),
    'aria-invalid': !!error,
    'aria-describedby': error ? id + '-error' : undefined,
    ...props,
  };
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children ? (
        <select {...attributes}>{children}</select>
      ) : type === 'textarea' ? (
        <textarea {...attributes} />
      ) : (
        <input type={type} {...attributes} />
      )}
      {error && (
        <small className="error" id={id + '-error'}>
          {error}
        </small>
      )}
    </div>
  );
}
