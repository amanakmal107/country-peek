import { useState, useEffect } from "react";

function useCountries(query) {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setCountries([]);
      return;
    }

    const controller = new AbortController();
    const fetchCountries = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/name/${query}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          if (response.status === 404) {
            setCountries([]);
            return;
          }
          throw new Error("Failed to fetch countries");
        }

        const data = await response.json();
        setCountries(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchCountries, 300);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query]);

  return { countries, loading, error };
}

export default useCountries;