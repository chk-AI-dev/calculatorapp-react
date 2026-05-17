export default function ButtonPanel({ buttons, onPress }) {
  return (
    <div className="buttons">
      {buttons.map((button) => (
        <button
          key={button.label}
          type="button"
          className={`btn ${button.className || ''}`.trim()}
          onClick={() => onPress(button.action, button.value)}
        >
          {button.label}
        </button>
      ))}
    </div>
  );
}
