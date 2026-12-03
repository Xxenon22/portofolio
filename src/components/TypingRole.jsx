import { useState, useEffect } from "react";

function TypingRole({
  roles = [
    "Full-Stack Web Developer",
    "Backend Engineer",
    "System Administrator",
  ],
  typingSpeed = 85,
  deletingSpeed = 45,
  pauseDuration = 1800,
}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), pauseDuration);
          return;
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));
        if (text === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }
    };

    const timer = setTimeout(
      handleTyping,
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex, roles, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <div className="flex items-center gap-2 text-lg sm:text-2xl font-mono font-semibold text-slate-700 dark:text-slate-300 h-9">
      <span className="text-accent-500">&gt;</span>
      <span>{text}</span>
      <span className="inline-block w-0.5 h-6 bg-accent-500 animate-cursor"></span>
    </div>
  );
}

export default TypingRole;
