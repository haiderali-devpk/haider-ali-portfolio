import "./Loader.css";

export default function Loader({ done }) {
  return (
    <div
      className={done ? "loader done" : "loader"}
      aria-hidden="true"
    >
      <div className="loader-name">
        <span>
          HAIDER&nbsp;ALI<span className="dot">.</span>
        </span>
      </div>
    </div>
  );
}
