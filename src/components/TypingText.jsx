import "./TypingText.css";

export default function TypingText({
  text,
  chars,
  startIndex,
  shownCount,
  currentIndex,
}) {
  return (
    <>
      <span className="visually-hidden">{text}</span>
      {chars.map((item, index) => {
        const globalIndex = startIndex + index;
        const classNames = ["typing-char"];

        if (item.isDot) {
          classNames.push("dot");
        }

        if (globalIndex < shownCount) {
          classNames.push("shown");
        }

        if (globalIndex === currentIndex) {
          classNames.push("current");
        }

        return (
          <span
            key={globalIndex}
            className={classNames.join(" ")}
            aria-hidden="true"
          >
            {item.char}
          </span>
        );
      })}
    </>
  );
}
