import { useState } from "react";

import "./App.css";
import LoadingDemo from "./components/LoadingDemo";

function App() {
  const [rate, setRate] = useState(1);
  const [count, setCount] = useState(0);
  const [city, setCity] = useState("");

  return (
    <>
      <LoadingDemo/>
    </>
  );
}

export default App;
