export default function TextField({ type = 'text', placeholder, registration, error, autoComplete, multiline = false }) {
  const className = `input ${multiline ? 'input--area' : ''} ${error ? 'input--error' : ''}`;
  return (
    <label className="field">
      {multiline ? (
        <textarea className={className} placeholder={placeholder} rows={4} {...registration} />
      ) : (
        <input className={className} type={type} placeholder={placeholder} autoComplete={autoComplete} {...registration} />
      )}
      {error && <span className="field__error">{error.message}</span>}
    </label>
  );
}
