export default function Stats({ items }) {
  if (items.length === 0)
    return (
      <footer className="stats">
        <em>Start adding items to your packing list!</em>
      </footer>
    );

  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / items.length) * 100);

  return (
    <footer className="stats">
      <em>
        You have {items.length} items on your list, and you already packed{" "}
        {numPacked} items ({percentage}%)
      </em>
    </footer>
  );
}
