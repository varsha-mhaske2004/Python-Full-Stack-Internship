
import { useState } from "react";
import DestinationCard from "../components/Destinationcard.jsx";

function Favorites() {

  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem("favourites")) || [];
  });

  // Remove Favourite
  const removeFavourite = (destination) => {

    const updatedFavourites = favourites.filter(
      (item) => item.id !== destination.id
    );

    setFavourites(updatedFavourites);

    localStorage.setItem(
      "favourites",
      JSON.stringify(updatedFavourites)
    );
  };

  return (
    <main className="page-content">

      <h1>My Favourite Destinations ❤️</h1>

      {favourites.length === 0 ? (

        <p className="no-results">
          No Favourite Destinations Yet!
        </p>

      ) : (

        <div className="destination-container">

          {favourites.map((destination) => (

            <DestinationCard
              key={destination.id}
              destination={destination}
              isFavourite={true}
              onToggleFavourite={removeFavourite}
            />

          ))}

        </div>

      )}

    </main>
  );
}

export default Favorites;
