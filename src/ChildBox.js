import { forwardRef, useImperativeHandle } from "react";

const ChildBox = forwardRef(({ handleClick }, ref) => {
  useImperativeHandle(ref, () => ({
    showMessage() {
      alert("Hello from Child Component!");
    },
  }));

  return (
    <div style={{ padding: 10, background: "#eee", marginTop: 20 }}>
      <button onClick={handleClick}>Child Button</button>
    </div>
  );
});

export default ChildBox;