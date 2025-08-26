function Item({ value, highlight }) {
  return (
    <div className={`text-slate-100 updated${highlight ? "updated item" : ""}`}>
      {value}
    </div>
  );
}

export default Item;