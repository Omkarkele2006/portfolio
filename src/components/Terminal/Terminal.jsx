import React, { useState, useEffect, useRef } from "react";
import styles from "./Terminal.module.css";
import { playKeyboardClick } from "./audioUtils";
import { runCommand } from "./commandEngine";
import { projects } from "../../data/projects";
import ProjectModal from "../ProjectModal/ProjectModal";
import {
  trackProjectView,
  trackEvent
} from "../../services/analyticsService";

function Terminal({ onExit }) {
  // Initial system messages
  const [history, setHistory] = useState([
    { type: "output", text: "OM-OS [Version 10.0.22621.2428]" },
    { type: "output", text: "(c) Om Karkele. All rights reserved.\n" },
    { type: "output", text: "System connection established. Matrix bridge active." },
    { type: "output", text: "Type 'help' to begin session.\n" }
  ]);

  const [command, setCommand] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [path, setPath] = useState(["C:", "om-karkele", "portfolio"]);
  const [cmdStack, setCmdStack] = useState([]);
  const [stackPtr, setStackPtr] = useState(-1);

  const audioCtxRef = useRef(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
  }, []);

  // Auto-scroll logic
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleTerminalClick = () => {
    // Resume context if suspended (browser security)
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    inputRef.current?.focus();
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    // Play subtle click for every character typed
    if (value.length >= command.length) {
      playKeyboardClick(audioCtxRef.current);
    }
    setCommand(value);
  };

  const playEnterSound = () => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = "sine";
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      playEnterSound();

      if (!command.trim()) {
        const prompt = path.join("\\") + ">";
        setHistory(prev => [...prev, { type: "input", text: prompt }]);
        return;
      }
      if (
        command.toLowerCase() === "contact"
      ) {
        trackEvent(
          "CONTACT_CLICK",
          "terminal_email"
        );
      }
      const result = runCommand(command, path, setPath);
      if (result.action === "OPEN_PROJECT") {
        const project = projects.find(
          p => p.id === result.projectId
        );

        if (project) {

          trackProjectView(project.id);

          trackEvent(
            "PROJECT_OPEN",
            project.id
          );

          setSelectedProject(project);
        }

        const prompt = path.join("\\") + ">";

        setHistory(prev => [
          ...prev,
          {
            type: "input",
            text: `${prompt} ${command}`
          },
          {
            type: "output",
            text: `Opening ${project.title}...`
          }
        ]);
        setCmdStack(prev => {
          if (prev[0] === command) return prev;
          return [command, ...prev];
        });
        setStackPtr(-1);
        setCommand("");
        return;
      }
      if (result.action === "CLEAR") {
        setHistory([]);
      } else if (result.action === "EXIT_TO_LITE") {
        onExit?.();
        return;
      }
      else if (result.action === "OPEN_RESUME") {

        const prompt = path.join("\\") + ">";

        setHistory(prev => [
          ...prev,
          {
            type: "input",
            text: `${prompt} ${command}`
          },
          {
            type: "output",
            text: result.output
          }
        ]);

        setTimeout(() => {
          trackEvent(
            "RESUME_DOWNLOAD",
            "resume.pdf"
          );
          window.open("/resume.pdf", "_blank");
        }, 1000);

        setCmdStack(prev =>
          prev[0] === command ? prev : [command, ...prev]
        );

        setStackPtr(-1);
        setCommand("");

        return;
      }
      else {
        const prompt = path.join("\\") + ">";
        setHistory(prev => [
          ...prev,
          { type: "input", text: `${prompt} ${command}` },
          { type: "output", text: result.output }
        ]);
      }

      setCmdStack(prev => {
        if (prev[0] === command) return prev;
        return [command, ...prev];
      });
      setStackPtr(-1);
      setCommand("");
    }

    // Command History Traversal
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (stackPtr < cmdStack.length - 1) {
        const newPtr = stackPtr + 1;
        setStackPtr(newPtr);
        setCommand(cmdStack[newPtr]);
      }
    }
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (stackPtr > 0) {
        const newPtr = stackPtr - 1;
        setStackPtr(newPtr);
        setCommand(cmdStack[newPtr]);
      } else if (stackPtr === 0) {
        setStackPtr(-1);
        setCommand("");
      }
    }
  };

  return (
    <div className={styles.terminal} onClick={handleTerminalClick}>
      <div className={styles.history}>
        {history.map((line, index) => (
          <div key={index} className={line.type === "input" ? styles.inputLine : styles.outputLine}>
            <pre className={styles.preText}>{line.text}</pre>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className={styles.inputArea}>
        <span className={styles.prompt}>{path.join("\\")}&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={command}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          className={styles.input}
          autoFocus
          spellCheck="false"
          autoComplete="off"
        />
      </div>
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

export default Terminal;