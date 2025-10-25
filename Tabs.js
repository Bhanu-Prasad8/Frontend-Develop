import React from "react";

export default function Tabs({ options, selected, setSelected }) {
  return (
    <div className="mt-5 flex space-x-4">
      {options.map((opt, i) => (
        <button
          key={opt}
          className={`px-4 py-2 rounded-t ${selected === i ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-800"}`}
          onClick={() => setSelected(i)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
