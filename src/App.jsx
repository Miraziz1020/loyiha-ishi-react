import { useState } from "react";
import Header from "./components/header/Header";

export default function App() {

  const [counter, setCounter] =  useState(0);

  return (
    <div>
      <Header/>




      {counter}
      <button onClick={() => setCounter((prev) => prev + 1)}>+</button>
    </div>
  )
}
