"use client";

import { MessageCircleIcon, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function WhatsappIcon() {
  const [visible, setVisible] = useState(true);
  const message = encodeURIComponent(
    "Hello Eugene Kuria, I have an idea I'd like to discuss."
  )

  return (
    <div className="fixed bottom-12 right-6 flex items-end gap-3 z-50">
     {visible && (
        <div className="relative animate-fade-in bg-muted-foreground rounded-3xl rounded-br-sm max-w-[250px] px-6 py-3 shadow-2xl ring-1 ring-black/5">
        <button
          onClick={() => setVisible(false)}
          aria-label="Dismiss"
          className="absolute -top-4 -right-1 rounded-full bg-gray-200 p-1 text-gray-600 hover:bg-gray-300">
            
          <X className="size-3" />
        </button>

        <p className="text-primary-foreground/65 text-sm font-semibold">Let's Talk!</p>
        <p className="text-xs text-primary-foreground mt-1">Got an Idea? Chat on WhatsApp</p>
      </div>

     )}
      <Link
        href={`https://wa.me/254768863372?text=${message}`} target="_blank" 
        className="relative flex items-center justify-center text-white bg-green-500 rounded-full h-16 w-16 shadow-xl transition-transform hover:scale-110">
        <span className="absolute inset-0 rounded-full bg-green-500 opacity-60 animate-ping" />
        <svg
          viewBox="0 0 64 56"
          aria-hidden="true"
          className="pointer-events-none absolute -top-7 -right-3 z-20 h-11 w-12 rotate-20 drop-shadow-md">
          <path d="M6 44 Q14 10 44 12 Q54 14 56 26 Q46 20 42 28 Q50 36 54 44 Z" fill="#dc2626" />
          <rect x="2" y="40" width="56" height="12" rx="6" fill="#ffffff" />
          <circle cx="56" cy="27" r="6" fill="#ffffff" />
        </svg>
        <MessageCircleIcon className="relative z-10" />
      </Link>
    </div>
  );
}