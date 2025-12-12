import React from "react";

export default function DataTable({ data }) {
  if (!data || data.length === 0) {
    return <p>Немає даних для відображення.</p>;
  }

  const columns = Object.keys(data[0]).filter((key) => key !== "__v");

  return (
    <table>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col}>{col.toUpperCase()}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row._id || JSON.stringify(row)}>
            {columns.map((col) => {
              const value = row[col];
              return (
                <td key={col}>
                  {typeof value === "object"
                    ? JSON.stringify(value)
                    : String(value)}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}