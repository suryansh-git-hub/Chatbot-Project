import { useEffect, useRef } from "react";

export default function AutoScroll({ children, dependency }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [dependency]);

  return (
    <div ref={containerRef} className="chat-messages-container">
      {children}
    </div>
  );
}
