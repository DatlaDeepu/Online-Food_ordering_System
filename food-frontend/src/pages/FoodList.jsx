import { useEffect, useState } from "react";
import axios from "axios";

function FoodList() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/foods"
      );

      console.log("Foods:", response.data);

      setFoods(response.data);
    } catch (error) {
      console.error("Error fetching foods:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1
        style={{
          textAlign: "center",
          fontSize: "60px",
          marginBottom: "20px",
        }}
      >
        Food Menu
      </h1>

      <div style={{ textAlign: "center" }}>
        <input
          type="text"
          placeholder="Search Food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "350px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid gray",
            marginBottom: "30px",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        {foods
          .filter(
            (food) =>
              food.foodName
                .toLowerCase()
                .includes(search.toLowerCase()) ||
              food.category
                .toLowerCase()
                .includes(search.toLowerCase())
          )
          .map((food) => (
            <div
              key={food.id}
              style={{
                width: "280px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
                textAlign: "center",
                backgroundColor: "white",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
                alt={food.foodName}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />

              <h2>{food.foodName}</h2>

              <p>
                <strong>Category:</strong> {food.category}
              </p>

              <p>
                <strong>Price:</strong> ₹{food.price}
              </p>

              <button
                style={{
                  backgroundColor: "#ff5722",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
                onClick={() =>
                  alert(`${food.foodName} added to cart`)
                }
              >
                Add To Cart
              </button>
            </div>
          ))}
      </div>

      {foods.length === 0 && (
        <h2 style={{ textAlign: "center", color: "red" }}>
          No Foods Found
        </h2>
      )}
    </div>
  );
}

export default FoodList;