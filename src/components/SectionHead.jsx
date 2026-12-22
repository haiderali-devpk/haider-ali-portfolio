import "./SectionHead.css";

export default function SectionHead({ title, accent, index, label }) {
  return (
    <div className="section-head reveal">
      <h2>
        {title} <em>{accent}</em>
      </h2>
      <span className="section-index">
        <b>{index}</b> / {label}
      </span>
    </div>
  );
}
