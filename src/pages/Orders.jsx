import { useStateValue } from "../context/StateProvider";
import Order from "../components/Order";

function Orders() {
  const [{ orders }] = useStateValue();

  return (
    <div className="orders">
      <h1>Your Orders (Local Session)</h1>

      <div className="orders__order">
        {orders?.map((order) => (
          <Order key={order.id} order={order} />
        ))}
        {orders.length === 0 && <p>No orders yet. Try buying something!</p>}
      </div>
    </div>
  );
}

export default Orders;
