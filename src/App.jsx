import React from "react";

export default function App() {
  const destinations = [
    {
      name: "Paris, France",
      region: "Europe",
      attraction: "Eiffel Tower",
      why: "I want to experience the beautiful architecture, art museums, and the romantic atmosphere of the city."
    },
    {
      name: "Kyoto, Japan",
      region: "Asia",
      attraction: "Fushimi Inari Shrine",
      why: "I love the idea of exploring ancient temples, peaceful gardens, and traditional Japanese culture."
    },
    {
      name: "Reykjavík, Iceland",
      region: "Europe",
      attraction: "Northern Lights",
      why: "I want to witness the magical aurora and explore Iceland’s unique volcanic landscapes."
    },
    {
      name: "Bali, Indonesia",
      region: "Asia",
      attraction: "Beaches & Rice Terraces",
      why: "The calm nature, tropical beaches, and cultural temples make it a dream relaxation spot for me."
    }
  ];

  return (
    <div className="app">
      {/* Header Section */}
      <header className="hero">
        <h1>My Dream Travel Destinations</h1>
        <p className="tagline">Exploring the world, one dream at a time</p>
      </header>

      {/* About Section */}
      <section className="card">
        <h2>About My Travel Dreams</h2>
        <p>
          I love exploring new countries, learning about different cultures, and discovering unique
          traditions around the world. Traveling inspires me to grow, gain new perspectives, and
          collect unforgettable memories. I want to see the world’s beauty and experience as many
          adventures as possible.
        </p>
      </section>

      {/* Destinations List */}
      <section className="card">
        <h2>Destinations I Want to Visit</h2>
        <div className="dest-list">
          {destinations.map((place, index) => (
            <div className="dest" key={index}>
              <h3>{place.name}</h3>
              <p className="meta">
                {place.region} — Main Attraction: <strong>{place.attraction}</strong>
              </p>
              <p>{place.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Travel Goals */}
      <section className="card">
        <h2>My Travel Goals</h2>
        <ul>
          <li>Visit all 7 continents someday.</li>
          <li>Try local food in at least 10 different countries.</li>
          <li>Learn basic phrases in 5 languages before travelling.</li>
        </ul>
      </section>

      <footer className="footer">
        <p>Built with  using React + Vite</p>
      </footer>
    </div>
  );
}
