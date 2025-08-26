import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Item from "./Item.jsx";

function VirtualDOMPanel({ text }) {
  const [time, setTime] = useState(0);
  const list = Array.from({ length: 500 }, (_, i) => i);

  useEffect(() => {
    const start = performance.now();
    requestAnimationFrame(() => {
      const end = performance.now();
      setTime((end - start).toFixed(2));
    });
  }, [text]);

  return (
    <div className="">
      {/* <h2 className="font-extrabold text-2xl p-2 text-white">Virtual DOM (React)</h2> */}
      <p className="text-green-400 font-mono text-[3rem]">
        Update Time: {time} ms
      </p>
      {list.map((item, index) => (
        <motion.div
          key={item === 0 ? `updated-${text}` : +item}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.005 }}
          className="item updated"
        >
          <Item
            value={item === 0 ? text : item}
            highlight={item === 0} // highlight only updated one
          />
        </motion.div>
      ))}
    </div>
  );
}

export default VirtualDOMPanel;
