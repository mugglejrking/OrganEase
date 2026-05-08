import React, { useState, useEffect, useRef, Fragment } from "react";
import Layout from "./index";
import moment from "moment";
import donationKnowledgeBase from "./DonationKnowledge";

const AIAssistantPageComponent = () => {
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hello! I am your dedicated OrganEase AI Assistant. I'm here to help you navigate the complexities of organ donation, legal requirements, and medical eligibility. How can I help you today?",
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
    { label: "Matching Process", query: "matching" },
    { label: "Impact of Donation", query: "lives" },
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

    setTimeout(() => {
      processResponse(messageToSend);
    }, 1000);
  };

  const processResponse = (input) => {
    const query = input.toLowerCase();
    const match = donationKnowledgeBase.find((item) =>
      item.keywords.some((keyword) => query.includes(keyword))
    );

    let botResponse = "";
    if (match) {
      botResponse = match.answer;
    } else if (query.includes("hello") || query.includes("hi")) {
      botResponse = "Hi there! I'm ready to answer your questions about organ donation. What's on your mind?";
    } else {
      botResponse = "That's a very specific question. While I'm trained on general donation knowledge, for this specific detail, I recommend speaking with a transplant coordinator or legal expert. Is there anything else I can help with?";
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
        text: "History cleared. I'm ready for your next question.",
        time: new Date(),
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto flex flex-col h-[80vh] bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-yellow-800 p-6 text-white flex justify-between items-center shadow-lg relative z-10">
          <div className="flex items-center space-x-4">
            <div className="bg-yellow-700 p-3 rounded-2xl shadow-inner">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">AI Assistant Hub</h1>
              <div className="flex items-center space-x-2">
                <span className="h-2 w-2 bg-green-400 rounded-full animate-pulse"></span>
                <p className="text-xs text-yellow-100 uppercase tracking-widest font-black">Interactive Knowledge Base</p>
              </div>
            </div>
          </div>
          <button 
            onClick={clearChat}
            className="flex items-center space-x-2 bg-yellow-700/50 hover:bg-yellow-700 px-4 py-2 rounded-xl transition-all text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Clear History</span>
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-gray-50/30 scrollbar-hide">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex flex-col ${msg.type === "user" ? "items-end" : "items-start"} animate-fade-in`}
            >
              <div className={`flex items-start max-w-[80%] space-x-3 ${msg.type === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"}`}>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${msg.type === "user" ? "bg-gray-200 text-gray-600" : "bg-yellow-100 text-yellow-800"}`}>
                  {msg.type === "user" ? "ME" : "AI"}
                </div>
                <div
                  className={`p-5 rounded-3xl shadow-sm text-base leading-relaxed ${
                    msg.type === "user"
                      ? "bg-yellow-800 text-white rounded-tr-none shadow-yellow-900/10"
                      : "bg-white text-gray-800 border border-gray-100 rounded-tl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
              <span className="text-[10px] text-gray-400 mt-2 px-12">
                {moment(msg.time).format("LT")}
              </span>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-start space-x-3 animate-fade-in px-12">
              <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none flex space-x-1.5 shadow-sm">
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Quick Actions Footer */}
        <div className="px-8 py-5 bg-white border-t border-gray-50 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)]">
          <p className="text-[11px] text-gray-400 font-black uppercase tracking-[0.2em] mb-4 text-center">
            Common Topics to Explore
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {quickActions.map((action, i) => (
              <button
                key={i}
                onClick={() => handleSend(null, action.query)}
                className="text-xs font-bold text-yellow-900 bg-yellow-50 hover:bg-yellow-800 hover:text-white border border-yellow-200 px-5 py-2.5 rounded-2xl transition-all transform hover:-translate-y-0.5 active:scale-95"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-8 bg-white border-t border-gray-100">
          <form onSubmit={handleSend} className="relative flex items-center bg-gray-100 rounded-[2rem] px-6 py-2.5 transition-all focus-within:bg-white focus-within:ring-4 focus-within:ring-yellow-800/5">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="How can we assist you with donation today?"
              className="flex-1 bg-transparent border-none py-4 text-base focus:ring-0 outline-none text-gray-700 font-medium"
            />
            <button
              type="submit"
              className="ml-4 bg-yellow-800 text-white p-4 rounded-full hover:bg-yellow-900 transition-all shadow-xl shadow-yellow-800/20 active:scale-90"
            >
              <svg className="w-6 h-6 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9-2-9-18-9 18 9 2zm0 0v-8" />
              </svg>
            </button>
          </form>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-400">
            <div className="flex items-center space-x-2 mb-2 sm:mb-0">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>HIPAA Compliant Data Handling</span>
            </div>
            <div className="font-bold text-red-400">
              For Emergencies: 1-800-ORGAN-HELP
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AIAssistantPage = () => {
  return <Layout children={<AIAssistantPageComponent />} />;
};

export default AIAssistantPage;
