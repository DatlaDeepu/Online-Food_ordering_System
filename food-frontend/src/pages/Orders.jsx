function Orders() {

  return (
    <div>

      <h1>My Orders</h1>

      <table border="1">

        <thead>
          <tr>
            <th>Order Id</th>
            <th>Food</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>Chicken Biryani</td>
            <td>250</td>
            <td>Delivered</td>
          </tr>
        </tbody>

      </table>

    </div>
  );
}

export default Orders;