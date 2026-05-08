import React, { useState, useEffect, useRef, Fragment } from "react";
import { useLocation } from "react-router-dom";
import moment from "moment";
import donationKnowledgeBase from "./DonationKnowledge";

const AIAssistant = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hello! I am your OrganEase AI Assistant. I can help you with legal and medical questions regarding organ donation. What would you like to know?",
      time: new Date(),
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef();

  const quickActions = [
    { label: "Legal Requirements", query: "legal requirements" },
    { label: "Donation Costs", query: "cost" },
    { label: "Who can donate?", query: "eligibility" },
    { label: "Brain Death", query: "brain death" },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = (e, customQuery = null) => {
    if (e) e.preventDefault();
    const messageToSend = customQuery || userInput;
    if (!messageToSend.trim()) return;

    setMessages((prev) => [
      ...prev,
      { type: "user", text: messageToSend.trim(), time: new Date() },
    ]);
    setUserInput("");
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      processResponse(messageToSend);
    }, 1000);
  };

  const processResponse = (input) => {
    const query = input.toLowerCase();

    // Simple Keyword matching
    const match = donationKnowledgeBase.find((item) =>
      item.keywords.some((keyword) => query.includes(keyword))
    );

    let botResponse = "";
    if (match) {
      botResponse = match.answer;
    } else if (query.includes("hello") || query.includes("hi")) {
      botResponse =
        "Hi there! How can I assist you today with organ donation information?";
    } else {
      botResponse =
        "I'm not sure about that specific detail. For complex medical or legal advice, we recommend contacting our support team or consulting a healthcare professional directly.";
    }

    setIsTyping(false);
    setMessages((prev) => [
      ...prev,
      { type: "bot", text: botResponse, time: new Date() },
    ]);
  };

  const clearChat = () => {
    setMessages([
      {
        type: "bot",
        text: "Chat cleared. How can I help you now?",
        time: new Date(),
      },
    ]);
  };

  return (
    <Fragment>
      {location.pathname !== "/ai-assistant" && (
        <Fragment>
          {/* Floating Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center ${
              isOpen ? "bg-gray-800 rotate-90" : "bg-yellow-800"
            }`}
            title="AI Assistant"
          >
            {isOpen ? (
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <div className="relative">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
                </span>
              </div>
            )}
          </button>

          {/* Chat Window */}
          {isOpen && (
            <div className="fixed bottom-24 right-6 z-50 w-[90vw] sm:w-96 h-[500px] max-h-[70vh] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-slide-in">
              {/* Header */}
              <div className="bg-yellow-800 p-5 text-white shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-yellow-700 p-2.5 rounded-2xl shadow-inner">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-base leading-tight">
                        OrganEase AI
                      </h3>
                      <div className="flex items-center space-x-1.5">
                        <span className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></span>
                        <span className="text-[10px] text-yellow-100 uppercase tracking-widest font-black">
                          Always Online
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={clearChat}
                    className="p-2 hover:bg-yellow-700 rounded-xl transition-colors"
                    title="Clear Chat"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-gray-50/50 scrollbar-hide">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex flex-col ${
                      msg.type === "user" ? "items-end" : "items-start"
                    } animate-fade-in`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                        msg.type === "user"
                          ? "bg-yellow-800 text-white rounded-tr-none"
                          : "bg-white text-gray-800 border border-gray-100 rounded-tl-none"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-gray-400 mt-1.5 px-1">
                      {moment(msg.time).format("LT")}
                    </span>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-start space-x-2 animate-fade-in">
                    <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-tl-none flex space-x-1 shadow-sm">
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                      <div
                        className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      ></div>
                    </div>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>

              {/* Quick Actions */}
              <div className="px-5 py-3 bg-white/80 backdrop-blur-sm border-t border-gray-50">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-2.5">
                  Quick Suggestions
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(null, action.query)}
                      className="text-[11px] font-medium text-yellow-800 bg-yellow-50 hover:bg-yellow-100 border border-yellow-100 px-3 py-1.5 rounded-full transition-all active:scale-95"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-100">
                <form
                  onSubmit={handleSend}
                  className="relative flex items-center bg-gray-100 rounded-2xl px-4 py-1.5 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-yellow-800/20"
                >
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Ask your question..."
                    className="flex-1 bg-transparent border-none py-2.5 text-sm focus:ring-0 outline-none text-gray-700"
                  />
                  <button
                    type="submit"
                    className="ml-2 bg-yellow-800 text-white p-2.5 rounded-xl hover:bg-yellow-900 transition-all shadow-md active:scale-90"
                  >
                    <svg
                      className="w-5 h-5 transform rotate-90"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9-2-9-18-9 18 9 2zm0 0v-8"
                      />
                    </svg>
                  </button>
                </form>
                <p className="mt-3 text-[10px] text-gray-400 text-center leading-tight">
                  🔒 Secure Session • For urgent help, call 1-800-ORGAN-HELP
                </p>
              </div>
            </div>
          )}
        </Fragment>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `,
        }}
      />
    </Fragment>
  );
};

export default AIAssistant;
