import React, { useState } from "react";
import { SearchInput } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  const cities = ["Athens", "Berlin", "Lisbon"].filter((city) =>
    city.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-80 gap-3">
      <SearchInput
        aria-label="Find a city"
        placeholder="Find a city"
        value={query}
        onValueChange={setQuery}
      />
      <ul>
        {cities.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
      {!cities.length && <p role="status">No cities found</p>}
    </div>
  );
}
