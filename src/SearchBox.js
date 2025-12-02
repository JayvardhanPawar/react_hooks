import { useRef, useLayoutEffect } from "react";

export default function SearchBox({ value, setValue }) {
  const inputRef = useRef(null);

  useLayoutEffect(() => {
    inputRef.current.style.border = "2px solid blue";
  }, []);

  return (
    <input
      ref={inputRef}
      placeholder="Search Users..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      style={{ padding: 10, width: "100%", marginBottom: 20, fontSize: 16 }}
    />
  );
}