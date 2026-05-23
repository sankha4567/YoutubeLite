// eslint-disable-next-line react/prop-types
const ChatMessage = ({ name, message }) => {
  return (
    <div className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-[var(--hover-bg)] transition-colors">
      <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0">
        <img
          src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
          alt="user-icon"
          className="w-full h-full object-cover"
        />
      </div>
      <span className="font-semibold text-sm" style={{ color: "var(--text-color)" }}>{name}</span>
      <span className="text-sm opacity-80 truncate" style={{ color: "var(--text-color)" }}>{message}</span>
    </div>
  );
};

export default ChatMessage;
