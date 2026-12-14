"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { MessageCircle, X, Send, ExternalLink, Sparkles, CheckCheck } from "lucide-react";

const WHATSAPP_NUMBER = "254112792933";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
  whatsappPrefill?: string;
}

interface QuickReply {
  label: string;
  userText: string;
  botReply: string;
  whatsappPrefill: string;
}

const QUICK_REPLIES: QuickReply[] = [
  {
    label: "2027 Admissions",
    userText: "I would like to inquire about 2027 admissions.",
    botReply:
      "2027 admissions are open for Reception Class (age 3+, no uniform required), Kindergarten (PP1 & PP2), Primary (Grades 1–6), and Junior Secondary School (Grades 7–9 JSS). Required documents: Birth Certificate copy, 2 passport photos, and previous report form (if transferring).",
    whatsappPrefill:
      "Hello Milimani Kitengela Junior Academy, I would like to apply for 2027 admission for my child.",
  },
  {
    label: "2027 Fee Structure",
    userText: "Can you share the 2027 school fee structure?",
    botReply:
      "Our fees are family-friendly with flexible termly installments via M-Pesa or Bank Transfer. Tuition covers CBC learning, ICT computer lab, JSS science practicals, and core clubs. School bus transport and hot lunch/milk are optional. Tap below to receive the exact 2027 fee sheet on WhatsApp!",
    whatsappPrefill:
      "Hello Milimani Kitengela Junior Academy, please share the 2027 fee structure for my child's grade.",
  },
  {
    label: "School Bus Routes",
    userText: "Which areas do your school buses cover in Kitengela?",
    botReply:
      "Our monitored yellow school bus fleet covers Kitengela Town, Milimani Estate, Acacia, Yukos, EPZ, Noonkopir, Chuna, and neighboring estates — with trained bus attendants on every route. Message us your estate on WhatsApp to confirm pickup!",
    whatsappPrefill:
      "Hello Milimani Kitengela Junior Academy, I would like to check school bus transport availability and charges for my estate in Kitengela.",
  },
  {
    label: "Book a Campus Tour",
    userText: "I would like to visit the school for a campus tour.",
    botReply:
      "We would love to host you! Guided campus tours run Monday–Friday (8:00 AM – 4:00 PM) and Saturdays (8:00 AM – 12:30 PM). We are located next to Milimani Area, off Namanga Road, Kitengela.",
    whatsappPrefill:
      "Hello Milimani Kitengela Junior Academy, I would like to book a guided campus tour.",
  },
  {
    label: "Reception (Age 3+)",
    userText: "Tell me about Reception Class for 3-year-olds.",
    botReply:
      "Our Reception Class welcomes children from age 3 with NO mandatory school uniform! Learners enjoy play-based early childhood discovery, motor skill development, and our dedicated outdoor adventure play park.",
    whatsappPrefill:
      "Hello Milimani Kitengela Junior Academy, I would like more details about Reception Class (age 3+) for 2027.",
  },
];

function getTimeString() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function getSmartAutoReply(input: string): { reply: string; prefill: string } {
  const lower = input.toLowerCase();

  if (/(fee|fees|cost|price|pay|tuition|mpesa|installment|charge)/.test(lower)) {
    return {
      reply:
        "We offer affordable CBC tuition with flexible termly installments via M-Pesa or Bank Transfer. Tap below to get the official 2027 fee breakdown directly from our admissions desk on WhatsApp.",
      prefill: `Hello Milimani Kitengela Junior Academy, ${input}`,
    };
  }

  if (/(bus|transport|route|pickup|pick up|estate|van|acacia|yukos|epz|chuna|noonkopir)/.test(lower)) {
    return {
      reply:
        "Our supervised yellow school buses serve Kitengela Town, Milimani, Acacia, Yukos, EPZ, Noonkopir, and Chuna estates. Send your exact estate on WhatsApp so our transport office can confirm your route.",
      prefill: `Hello Milimani Kitengela Junior Academy, ${input}`,
    };
  }

  if (/(admi|enroll|apply|intake|2027|grade|jss|junior|primary|transfer|vacancy|space)/.test(lower)) {
    return {
      reply:
        "2027 admissions are currently open from Reception (age 3+) through Grade 9 (JSS). You can share your child's current grade on WhatsApp and our admissions team will guide you immediately.",
      prefill: `Hello Milimani Kitengela Junior Academy, ${input}`,
    };
  }

  if (/(where|location|map|direction|visit|tour|open|hour|address)/.test(lower)) {
    return {
      reply:
        "We are located next to Milimani Area, off Namanga Road, Kitengela, Kajiado County. Visiting hours: Mon–Fri 8:00 AM – 4:00 PM & Sat 8:00 AM – 12:30 PM. Tap below to schedule a visit on WhatsApp.",
      prefill: `Hello Milimani Kitengela Junior Academy, ${input}`,
    };
  }

  if (/(uniform|reception|playgroup|pp1|pp2|kindergarten|age|3 year|three year)/.test(lower)) {
    return {
      reply:
        "Children aged 3+ can join our play-based Reception Class with no formal school uniform required. PP1 (age 4) and PP2 (age 5) follow Kenya's CBC early years framework. Chat with us on WhatsApp for placement details!",
      prefill: `Hello Milimani Kitengela Junior Academy, ${input}`,
    };
  }

  if (/(chess|sport|club|swim|football|robot|coding|ict|lab|science)/.test(lower)) {
    return {
      reply:
        "Milimani features modern JSS STEM science labs, an ICT & Scratch coding hub, full-size football pitch, swimming, scouting, music, drama, and our trophy-winning National Chess program!",
      prefill: `Hello Milimani Kitengela Junior Academy, ${input}`,
    };
  }

  return {
    reply:
      "Thank you for reaching out to Milimani Kitengela Junior Academy! Click the button below to send your message directly to our admissions office on WhatsApp (+254 112 792 933) for an immediate response.",
    prefill: `Hello Milimani Kitengela Junior Academy, ${input}`,
  };
}

function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Jambo! 👋 Welcome to Milimani Kitengela Junior Academy. Pick a quick topic below or type your question for an instant answer.",
      time: "Now",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleQuickReply = (qr: QuickReply) => {
    const now = getTimeString();
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: qr.userText,
        time: now,
      },
      {
        id: `bot-${Date.now() + 1}`,
        sender: "bot",
        text: qr.botReply,
        time: now,
        whatsappPrefill: qr.whatsappPrefill,
      },
    ]);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const now = getTimeString();
    const { reply, prefill } = getSmartAutoReply(trimmed);

    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: "user",
        text: trimmed,
        time: now,
      },
      {
        id: `bot-${Date.now() + 1}`,
        sender: "bot",
        text: reply,
        time: now,
        whatsappPrefill: prefill,
      },
    ]);
    setInputText("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-[999] flex flex-col items-end gap-3">
      {/* Chat Popup Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp Chat with Milimani Kitengela Junior Academy"
          className="w-[340px] sm:w-[380px] max-w-[calc(100vw-2rem)] bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col animate-fadeIn"
        >
          {/* WhatsApp-style Header */}
          <div className="bg-[#075E54] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-full bg-white p-1 shrink-0 shadow-sm">
                <Image
                  src="/assets/images/logo3.png"
                  alt="Milimani Kitengela Junior Academy"
                  width={36}
                  height={36}
                  className="object-contain w-full h-full"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] border-2 border-[#075E54] rounded-full" />
              </div>
              <div className="min-w-0">
                <p className="font-extrabold text-sm leading-tight truncate">
                  Milimani Academy Admissions
                </p>
                <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] inline-block" />
                  Online · Replies instantly
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat"
              className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Conversation Area */}
          <div className="bg-[#ECE5DD] p-3.5 h-[320px] overflow-y-auto space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                    msg.sender === "user"
                      ? "bg-[#DCF8C6] text-gray-900 rounded-tr-sm"
                      : "bg-white text-gray-800 rounded-tl-sm"
                  }`}
                >
                  <p className="font-medium whitespace-pre-line">{msg.text}</p>

                  {msg.whatsappPrefill && (
                    <a
                      href={buildWhatsAppUrl(msg.whatsappPrefill)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-[11px] px-3 py-1.5 rounded-full shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Continue on WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}

                  <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-gray-500">
                    <span>{msg.time}</span>
                    {msg.sender === "user" && (
                      <CheckCheck className="w-3 h-3 text-sky-500" />
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Pre-filled Topics */}
          <div className="bg-gray-50 px-3 py-2.5 border-t border-gray-200">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#075E54]" />
              Quick Questions (Instant Reply)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr.label}
                  type="button"
                  onClick={() => handleQuickReply(qr)}
                  className="text-[11px] font-bold bg-white hover:bg-[#25D366] hover:text-white text-[#075E54] border border-[#25D366]/40 px-2.5 py-1 rounded-full transition-colors cursor-pointer shadow-xs"
                >
                  {qr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input + Direct WhatsApp Bar */}
          <form
            onSubmit={handleSendMessage}
            className="bg-white p-2.5 border-t border-gray-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message (fees, bus, 2027)..."
              className="flex-1 bg-gray-100 border border-gray-200 rounded-full px-3.5 py-2 text-xs text-gray-800 placeholder-gray-500 focus:outline-none focus:border-[#25D366]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-[#075E54] hover:bg-[#064c44] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Direct WhatsApp App Redirect Footer */}
          <a
            href={buildWhatsAppUrl(
              inputText.trim() ||
                "Hello Milimani Kitengela Junior Academy, I would like to inquire about 2027 admissions and fees."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-extrabold py-2.5 px-4 flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-white text-white" />
            <span>Chat Directly on WhatsApp (+254 112 792 933)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Floating WhatsApp Trigger Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        className="group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white pl-4 pr-5 py-3.5 rounded-full shadow-2xl border-2 border-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
      >
        <span className="relative flex items-center justify-center">
          {!isOpen && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-white opacity-40 animate-ping" />
          )}
          {isOpen ? (
            <X className="w-6 h-6 relative" />
          ) : (
            <MessageCircle className="w-6 h-6 fill-white text-white relative" />
          )}
        </span>
        <span className="font-extrabold text-xs sm:text-sm tracking-wide">
          {isOpen ? "Close Chat" : "WhatsApp Us"}
        </span>
      </button>
    </div>
  );
}
