function Cart() {

  const cartItems = [
    {
      id: 1,
      name: "Chicken Biryani",
      price: 250
    }
  ];

  return (
    <div>

      <h1>My Cart</h1>

      {cartItems.map(item => (

        <div key={item.id}>

          <h3>{item.name}</h3>

          <p>₹ {item.price}</p>

          <button>Remove</button>

        </div>

      ))}

      <h2>Total ₹250</h2>

      <button>Place Order</button>

    </div>
  );
}

export default Cart;