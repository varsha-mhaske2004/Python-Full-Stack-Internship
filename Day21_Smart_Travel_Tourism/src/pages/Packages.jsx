
import { useState } from "react";
import PackageCard from "../components/PackageCard";
import packages from "../data/packages.json";

function Packages() {
  const [priceFilter, setPriceFilter] = useState("All");
  const [durationFilter, setDurationFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // Filter Packages
  let filteredPackages = packages.filter((packageData) => {
    const price = Number(
      packageData.price.replace(/[₹,]/g, "")
    );

    const matchPrice =
      priceFilter === "All" ||
      (priceFilter === "Low" && price <= 10000) ||
      (priceFilter === "Medium" && price > 10000 && price <= 15000) ||
      (priceFilter === "High" && price > 15000);

    const matchDuration =
      durationFilter === "All" ||
      (durationFilter === "Short" && packageData.duration <= 3) ||
      (durationFilter === "Medium" && packageData.duration > 3 && packageData.duration <= 5) ||
      (durationFilter === "Long" && packageData.duration > 5);

    return matchPrice && matchDuration;
  });

  // Sort Packages
  if (sortOrder === "low") {
    filteredPackages.sort((a, b) =>
      Number(a.price.replace(/[₹,]/g, "")) -
      Number(b.price.replace(/[₹,]/g, ""))
    );
  }

  if (sortOrder === "high") {
    filteredPackages.sort((a, b) =>
      Number(b.price.replace(/[₹,]/g, "")) -
      Number(a.price.replace(/[₹,]/g, ""))
    );
  }

  return (
    <main className="package-list">
      <h2>Our Tour Packages</h2>

      {/* Package Filters */}
      <div className="package-filters">
        <select
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
        >
          <option value="All">All Prices</option>
          <option value="Low">Below ₹10,000</option>
          <option value="Medium">₹10,000 - ₹15,000</option>
          <option value="High">Above ₹15,000</option>
        </select>

        <select
          value={durationFilter}
          onChange={(e) => setDurationFilter(e.target.value)}
        >
          <option value="All">All Durations</option>
          <option value="Short">1-3 Days</option>
          <option value="Medium">4-5 Days</option>
          <option value="Long">Above 5 Days</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {/* Display Packages */}
      <div className="package-container">
        {filteredPackages.length > 0 ? (
          filteredPackages.map((packageData) => (
            <PackageCard
              key={packageData.id}
              packageData={packageData}
            />
          ))
        ) : (
          <p className="no-results">
            No packages available at the moment.
            Please check again later.
          </p>
        )}
      </div>
    </main>
  );
}

export default Packages;
