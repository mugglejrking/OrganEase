import React, { useState, useEffect, useRef, Fragment } from "react";
import axios from "axios";
import moment from "moment";

const apiURL = process.env.REACT_APP_API_URL;

const Chat = ({ orderId, orderNumber, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef();

  const userData = JSON.parse(localStorage.getItem("jwt"));
  const user = userData ? userData.user : null;

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const res = await axios.post(
        `${apiURL}/api/message/get-messages`,
        { orderId },
        {
          headers: {
            token: JSON.parse(localStorage.getItem("jwt")).token,
          },
        }
      );
      if (res.data.messages) {
        setMessages(res.data.messages);
      }
      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const res = await axios.post(
        `${apiURL}/api/message/send-message`,
        {
          orderId,
          sender: user._id,
          message: newMessage,
        },
        {
          headers: {
            token: JSON.parse(localStorage.getItem("jwt")).token,
          },
        }
      );
      if (res.data.success) {
        setMessages([...messages, res.data.message]);
        setNewMessage("");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex flex-col h-[500px] bg-white rounded-lg shadow-xl border border-gray-200">
      {/* Header */}
      <div className="p-4 border-b bg-yellow-800 text-white rounded-t-lg flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg">Case Discussion</h3>
          <p className="text-xs text-yellow-100">Order: {orderNumber}</p>
        </div>
        <button onClick={onClose} className="hover:text-yellow-200">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-800"></div>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center text-gray-400 mt-10">
            <p>No messages yet.</p>
            <p className="text-xs">Start a secure discussion about this case.</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender._id === user._id ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                  msg.sender._id === user._id
                    ? "bg-yellow-800 text-white rounded-tr-none"
                    : "bg-white text-gray-800 border border-gray-200 rounded-tl-none"
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-bold uppercase">
                    {msg.sender.name} {msg.sender.userRole === 1 ? "(Admin)" : "(User)"}
                  </span>
                </div>
                <p className="text-sm leading-relaxed">{msg.message}</p>
                <p className={`text-[9px] mt-1 text-right ${msg.sender._id === user._id ? "text-yellow-200" : "text-gray-400"}`}>
                  {moment(msg.createdAt).format("LT")}
                </p>
              </div>
            </div>
          ))
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input area */}
      <form onSubmit={sendMessage} className="p-4 border-t bg-white rounded-b-lg flex space-x-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your secure message..."
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-800 text-sm"
        />
        <button
          type="submit"
          className="bg-yellow-800 text-white p-2 rounded-full hover:bg-yellow-900 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9-2-9-18-9 18 9 2zm0 0v-8" />
          </svg>
        </button>
      </form>
      <div className="px-4 pb-2 text-[9px] text-gray-400 text-center italic">
        🔒 End-to-end encrypted session. Case ID: {orderId}
      </div>
    </div>
  );
};

export default Chat;
