import React from "react";

const Filter = ({ setTitleFilter, setRateFilter }) => {
  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Filter by title"
        onChange={(e) => setTitleFilter(e.target.value)}
      />

      <input
        type="number"
        placeholder="Filter by rating"
        onChange={(e) => setRateFilter(Number(e.target.value))}
      />
    </div>
  );
};

export default Filter;