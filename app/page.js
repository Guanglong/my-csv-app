"use client";

import { useEffect, useState } from "react";
import Papa from "papaparse";

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/data.csv")
      .then(res => res.text())
      .then(text => {
        const result = Papa.parse(text, { header: true });
        setData(result.data);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>CSV Data</h1>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            {data[0] &&
              Object.keys(data[0]).map((key) => (
                <th key={key}>{key}</th>
              ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {Object.values(row).map((val, j) => (
                <td key={j}>{val}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
