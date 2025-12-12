import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="input"
      type="text"
      placeholder="Пошук за назвою водойми або локацією..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}