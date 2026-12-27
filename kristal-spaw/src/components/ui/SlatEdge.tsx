/** Way into a deep-toned section: thin slats thicken while scrolling until they close into its solid colour. */
export default function SlatEdge() {
  return (
    <div className="slat-edge" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => <i key={index} />)}
    </div>
  );
}
