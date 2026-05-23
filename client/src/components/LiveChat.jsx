import { useState } from "react";
import ChatMessage from "./ChatMessage";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/chatSlice";
import { generateRandomName, makeid } from "../utils/Helper";
const LiveChat = () => {
  const [liveUpdate, setLiveUpdate] = useState("");
  const dispatch = useDispatch();
  const chatMessages = useSelector((store) => store.chat.messages);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("in set");
      dispatch(
        addMessage({
          name: generateRandomName(),
          message: makeid(30) + "🚀",
        })
      );
    }, 1500);
    return () => clearInterval(timer);
  }, []);
  console.log("hello from live");
  return (
    <div className="ml-2 flex flex-col h-[600px]">
      <div className="flex-1 p-2 rounded-t-xl overflow-y-scroll flex flex-col-reverse livechat">
        <div>
          {chatMessages.map((chat, i) => (
            <ChatMessage key={i} name={chat.name} message={chat.message} />
          ))}
        </div>
      </div>
      <form
        className="flex items-center gap-2 p-3 rounded-b-xl border-t-0 livechat"
        onSubmit={(e) => {
          e.preventDefault();
          dispatch(addMessage({ name: "Sankha Subhra Moitra", message: liveUpdate }));
          setLiveUpdate("");
        }}
      >
        <input
          type="text"
          className="flex-1 px-3 py-2 rounded-lg border input-border bg-transparent"
          placeholder="Say something..."
          value={liveUpdate}
          onChange={(e) => setLiveUpdate(e.target.value)}
        />
        <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold cursor-pointer transition-colors">
          Send
        </button>
      </form>
    </div>
  );
};

export default LiveChat;
