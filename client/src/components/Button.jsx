// eslint-disable-next-line react/prop-types
const Button = ({ name }) => {
  return (
    <div>
      <button className="px-5 m-2 py-2 rounded-lg button-bg"><span className="button-span">{name}</span></button>
    </div>
  );
};

export default Button;
