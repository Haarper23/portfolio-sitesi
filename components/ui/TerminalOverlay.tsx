"use client";

import React, { useState, useEffect, useRef } from "react";
import { projects } from "@/lib/data/projects";

export default function TerminalOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [output, setOutput] = useState<string[]>(["type 'help' for commands"]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "t" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
        const target = e.target as HTMLElement | null;
        const isInput =
          !!target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable);

        if (!isInput && !isOpen) {
          e.preventDefault();
          setIsOpen(true);
        }
      }

      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputValue.trim().toLowerCase();
    if (!cmd) return;

    const newOutput = [...output, `~ $ ${inputValue}`];

    switch (cmd) {
      case "help":
        newOutput.push("Available commands: help, projects, contact, clear, exit");
        break;
      case "projects":
        newOutput.push(...projects.map((p) => `${p.title} — ${p.status}`));
        break;
      case "contact":
        setInputValue("");
        setIsOpen(false);
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        return;
      case "exit":
        setInputValue("");
        setIsOpen(false);
        return;
      case "clear":
        setOutput([]);
        setInputValue("");
        return;
      default:
        newOutput.push(`command not found: ${cmd}`);
    }

    setOutput(newOutput);
    setInputValue("");
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Terminal"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
    >
      <div
        className="w-[92vw] max-w-xl flex flex-col rounded-2xl shadow-2xl overflow-hidden font-mono text-[12px] text-parchment"
        style={{ backgroundColor: "#16161f", border: "1px solid rgba(245,240,232,0.10)" }}
      >
        <div
          ref={scrollRef}
          className="p-6 overflow-y-auto max-h-[60vh] leading-relaxed whitespace-pre-wrap"
        >
          {output.map((line, i) => (
            <div key={i} className="mb-1">
              {line}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleCommand}
          className="flex items-center px-6 py-4"
          style={{ borderTop: "1px solid rgba(245,240,232,0.05)" }}
        >
          <span className="mr-2 text-parchment/50">~ $</span>
          <input
            type="text"
            autoFocus
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            aria-label="Terminal input"
            className="flex-1 bg-transparent outline-none text-parchment"
          />
        </form>
      </div>
    </div>
  );
}
