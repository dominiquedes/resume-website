import { useState } from "react";

const MIN = 1;
const MAX = 6;

export default function Seeder() {
  const [count, setCount] = useState(3);

  const rows = Array.from({ length: count }, (_, index) => ({
    field1: `value_${index}`,
    field2: "static_value",
    field3: index * 2,
  }));

  return (
    <div className="slip seeder">
      <p className="slip-kicker">pip install firebase-populator</p>
      <div className="seeder-count">
        <button
          type="button"
          onClick={() => setCount((value) => Math.max(MIN, value - 1))}
          disabled={count === MIN}
          aria-label="Fewer documents"
        >
          −
        </button>
        <p>{count} documents</p>
        <button
          type="button"
          onClick={() => setCount((value) => Math.min(MAX, value + 1))}
          disabled={count === MAX}
          aria-label="More documents"
        >
          +
        </button>
      </div>
      <div className="seed-list" aria-live="polite" aria-atomic="true">
        {rows.map((row, index) => (
          <div className="seed-entry" key={index}>
            <p className="seed-index">doc {index}</p>
            <p>
              <span>field1</span> {row.field1}
            </p>
            <p>
              <span>field2</span> {row.field2}
            </p>
            <p>
              <span>field3</span> {row.field3}
            </p>
          </div>
        ))}
      </div>
      <p className="caption">
        Same template as the package: a static value, or a function of the row
        index.
      </p>
    </div>
  );
}
