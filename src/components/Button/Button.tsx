import "./Button.scss";

type ButtonProps = {
  text: string;
  onClick?: () => void;
  btnGoal?: string;
  href?: string;
  target?: "_self" | "_blank";
};

export default function Button({
  text,
  onClick,
  btnGoal,
  href,
  target = "_self",
}: ButtonProps) {
  const sendMainButtonGoal = () => {
    if (!window._tmr || !btnGoal) return;

    window._tmr.push({
      id: "3718190",
      type: "reachGoal",
      goal: btnGoal,
    });
  };

  const handleClick = () => {
    sendMainButtonGoal();
    onClick?.();
  };

  if (href) {
    return (
      <a
        className="Button"
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        onClick={handleClick}
      >
        <p>{text}</p>
      </a>
    );
  }

  return (
    <button type="button" className="Button" onClick={handleClick}>
      <p>{text}</p>
    </button>
  );
}