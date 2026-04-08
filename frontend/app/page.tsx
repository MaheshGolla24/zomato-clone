"use client";

import React from 'react';

interface Restaurant {
  id: number;
  name: string;
  address: string;
  opening_time: string;
  closing_time: string;
}

export default function Home() {
  const [restaurants, setRestaurants] = React.useState<Restaurant[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    fetch('https://127.0.0.1:8000/api/restaurants', {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        return response.json();
      })
      .then((data: Restaurant[]) => {
        setRestaurants(data);
        setError(null);
      })
      .catch((fetchError) => {
        if (fetchError instanceof DOMException && fetchError.name === 'AbortError') {
          return;
        }

        console.error('Error fetching restaurants:', fetchError);
        setError('Unable to load restaurants.');
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  return (
    <div>
      <h1>Restaurants</h1>
      {loading && <p>Loading restaurants...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && restaurants.length === 0 && <p>No restaurants available.</p>}
      {!loading && !error &&
        restaurants.map((r: Restaurant) => (
          <div key={r.id}>
            <h2>{r.name}</h2>
            <p>{r.address}</p>
            <p>
              Open {r.opening_time} to {r.closing_time}
            </p>
          </div>
        ))}
    </div>
  );
}