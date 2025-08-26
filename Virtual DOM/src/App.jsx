import { useState } from "react";
import "./App.css";
import VirtualDOMPanel from "../Components/VirtualDOMPanel.jsx";

function App() {
  const [text, setText] = useState("");
  console.log();
  console.log("The Virtual DOM Tree is Appeared as:", <VirtualDOMPanel text={text} />);
  return (
    // <div className="px-8 my-20 space-x-4">
    <div className="px-8 py-9 my-4 space-y-5">
      <h2 className="font-extrabold text-2xl p-1 text-white">
        Virtual DOM (React)
      </h2>
      <input
        className="col-span-2 border p-2 text-black bg-sky-400 h-9 w-56 rounded-[0.2rem]"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
      />
      <VirtualDOMPanel text={text} />
    </div>
  );
}

export default App;
