function FoodCard({ food }) {
  return (
    <div className="food-card">
      <img
        src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
        alt={food.foodName}
      />

      <h3>{food.foodName}</h3>

      <p>{food.category}</p>

      <h4>₹ {food.price}</h4>

      <button>Add To Cart</button>
    </div>
  );
}

export default FoodCard;