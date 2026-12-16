function InputField({ label, type, value, onChange, placeholder, error }) {
  return (
    <div className="field">
      <label>
        <span className="field-label">{label}</span>
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={error ? "input input-error" : "input"}
        />
      </label>
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default InputField;