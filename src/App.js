import { useContext, useRef, useState, useCallback } from "react";
import { ThemeContext, ThemeProvider } from "./ThemeContext";
import Counter from "./Counter";
import Users from "./Users";
import SearchBox from "./SearchBox";
import ChildBox from "./ChildBox";

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}

function Dashboard() {
  const { dark, setDark } = useContext(ThemeContext);
  const [search, setSearch] = useState("");
  const childRef = useRef(null);

  const childClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  return (
    <div style={{
        padding: 30,
        background: dark ? "#222" : "#fff",
        color: dark ? "white" : "black",
        minHeight: "100vh",
      }}>
      <h1>React Hooks Dashboard</h1>

      <button onClick={() => setDark(!dark)}>Toggle Theme</button>

      <Counter />
      <SearchBox value={search} setValue={setSearch} />
      <Users search={search} />
      <ChildBox ref={childRef} handleClick={childClick} />

      <button style={{ marginTop: 20 }} onClick={() => childRef.current.showMessage()}>
        Call Child Method
      </button>
    </div>
  );
}