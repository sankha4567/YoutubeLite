// eslint-disable-next-line react/prop-types
const Button = ({ name }) => {
  return (
    <button
      className="px-4 py-1.5 mx-1 my-1 rounded-full text-sm font-medium border transition-colors hover:bg-[var(--hover-bg)] cursor-pointer whitespace-nowrap"
      style={{ borderColor: "var(--border-color)", color: "var(--text-color)", backgroundColor: "var(--card-bg)" }}
    >
      {name}
    </button>
  );
};

export default Button;
