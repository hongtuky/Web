import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,region")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  const filteredCountries = countries.filter((c) => {
    return (
      c.name.common.toLowerCase().includes(search.toLowerCase()) &&
      (region === "" || c.region === region)
    );
  });

  return (
    <div className="container">
      <h1>🌍 Countries Explorer</h1>

      {/* FORM */}
      <div className="filter-box">
        <input
          type="text"
          placeholder="🔍 Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={region} onChange={(e) => setRegion(e.target.value)}>
          <option value="">All Regions</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {/* LIST */}
      <div className="grid">
        {filteredCountries.map((c, index) => (
          <div className="card" key={index}>
            <img src={c.flags.png} alt={c.name.common} />
            <div className="card-body">
              <h3>{c.name.common}</h3>
              <p>{c.region}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;