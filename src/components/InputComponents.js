export default function InputComponents({ title, value, handleChange }) {
  return (
    <>
      <label>{title} </label>
      <input
        className="input"
        value={value}
        onChange={(n) => {
          return handleChange(n.target.value);
        }}
      />
    </>
  );
}
