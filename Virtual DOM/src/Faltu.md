import { useState } from "react";
import "./App.css";


// App.js
function App() {
   const [text, setText] = useState("");
   return (
      <div className="grid grid-cols-2 gap-4">
         <RealDOMPanel text={text} />
         <VirtualDOMPanel text={text} />
         <input value={text} onChange={(e) => setText(e.target.value)} />
      </div>
   );
}

// RealDOMPanel.js
function RealDOMPanel({ text }) {
   const list = Array.from({ length: 100 }, (_, i) => i);
   return (
     <div className="">
       <h2 className="font-extrabold text-4xl p-5">
         Real DOM Simulation
       </h2>
       {list.map((item) => (
         <div key={item}>
           <p className="text-white">{text}</p>
         </div> // Every item updates
       ))}
     </div>
   );
}
// VirtualDOMPanel.js
function VirtualDOMPanel({ text }) {
   const list = Array.from({ length: 100 }, (_, i) => i);
   return (
     <div>
       <h2 className="font-extrabold text-4xl p-5">Virtual DOM Simulation</h2>
       {list.map((item) => (
         <Item key={item} value={item === 0 ? text : item} />
       ))}
     </div>
   );
}


// Item.js
function Item({ value }) {
   return <div className="text-slate-100">{value}</div>; // Only changed items re-render
}


export default App