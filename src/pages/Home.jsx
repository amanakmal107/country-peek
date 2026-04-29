import { useState } from "react";
import SearchBar from "../components/SearchBar";
import CountryCard from "../components/CountryCard";
import useCountries from "../hooks/useCountries";

function Home() {
  const [query, setQuery] = useState("");
  const { countries, loading, error } = useCountries(query);

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />

      {loading && <p className="home__message">Searching for countries...</p>}
      
      {error && <p className="home__message home__message--error">{error}</p>}

      {!loading && !error && query && countries.length === 0 && (
        <p className="home__message">No countries found for "{query}".</p>
      )}

      {!query && (
        <p className="home__placeholder">
          Start searching to explore countries.
        </p>
      )}

      <div className="country-grid">
        {countries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}

export default Home;