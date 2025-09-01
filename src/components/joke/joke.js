import React, { useState, useEffect } from "react";

export default function JokeGenerator() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);

  // Function to fetch a joke
  const fetchJoke = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await res.json();
      setJoke(data);
    } catch (error) {
      console.error("Error fetching joke:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch a joke when component mounts
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>😂 Joke Generator</h1>
      {loading && <p>Loading...</p>}
      {joke && (
        <div>
          <p><strong>{joke.setup}</strong></p>
          <p>{joke.punchline}</p>
        </div>
      )}
      <button onClick={fetchJoke} style={{ marginTop: "20px", padding: "10px 20px" }}>
        Get New Joke
      </button>
    </div>
  );
}
