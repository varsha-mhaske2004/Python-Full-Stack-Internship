
import { useState } from "react";
import DestinationCard from "./Destinationcard.jsx";
import destinations from "../data/destinations.json";

function DestinationList() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [budget, setBudget] = useState("All");

    const categories = [
    "All",
    ...new Set(destinations.map((item) => item.category))
  ];

  const regions = [
    "All",
    ...new Set(destinations.map((item) => item.region))
  ];

  // Load saved favourites
  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites")) || [];
  });

  // Add or Remove Favourite
  const toggleFavourite = (destination) => {

    let updatedFavourites;

    const alreadyFavourite = favourites.some(
      (item) => item.id === destination.id
    );

    if (alreadyFavourite) {
      updatedFavourites = favourites.filter(
        (item) => item.id !== destination.id
      );
    } else {
      updatedFavourites = [...favourites, destination];
    }

    setFavourites(updatedFavourites);

    localStorage.setItem(
      "favourites",
      JSON.stringify(updatedFavourites)
    );
  };

  // Search and Filter Logic
  const filteredDestinations = destinations.filter((destination) => {

    const searchText = search.toLowerCase();

    const matchesSearch =
      destination.name.toLowerCase().includes(searchText) ||
      destination.location.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" ||
      destination.category === category;

    const matchesRegion =
      region === "All" ||
      destination.region === region;

    const price = Number(
      destination.price.replace(/[^\d]/g, "")
    );

    const matchesBudget =
      budget === "All" ||
      (budget === "Above"
        ? price > 30000
        : price < Number(budget));

    return (
      matchesSearch &&
      matchesCategory &&
      matchesRegion &&
      matchesBudget
    );
  });

  return (
    <section className="destination-list">

      <h2>Explore Popular Destinations</h2>

      <input
        className="destination-search"
        type="text"
        placeholder="Search destination by name or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="destination-filters">

        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
  <option key={item} value={item}>
    {item === "All" ? "All Categories" : item}
  </option>
))}
        </select>

        <select
          className="filter-select"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          {regions.map((item) => (
  <option key={item} value={item}>
    {item === "All" ? "All Regions" : item}
  </option>
))}
        </select>

        <select
          className="filter-select"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="All">All Budgets</option>
          <option value="5000">Under ₹5,000</option>
          <option value="10000">Under ₹10,000</option>
          <option value="15000">Under ₹15,000</option>
          <option value="20000">Under ₹20,000</option>
          <option value="30000">Under ₹30,000</option>
          <option value="Above">Above ₹30,000</option>
        </select>

      </div>

      <div className="destination-container">

        {filteredDestinations.length > 0 ? (

          filteredDestinations.map((destination) => (

            <DestinationCard
              key={destination.id}
              destination={destination}
              isFavourite={favourites.some(
                (item) => item.id === destination.id
              )}
              onToggleFavourite={toggleFavourite}
            />

          ))

        ) : (

          <p className="no-results">
            No destinations found.
            Please try different search or filters.
          </p>

        )}

      </div>

    </section>
  );
}

export default DestinationList;
