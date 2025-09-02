export default function Input({ label, ...props }) {
  return (
    <div className="row">
      {label && <label>{label}</label>}
      <input className="input" {...props} />
    </div>
  )
}
