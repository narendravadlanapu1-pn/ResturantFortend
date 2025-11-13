import React, { Component } from "react";
import "./index.css";

class DeliveryDashboard extends Component {
  state = {
    orders: [],
    loading: true,
  };

  componentDidMount() {
    this.fetchOrders();
  }

  fetchOrders = async () => {
    try {
      const response = await fetch(" https://resturantbackend-l9tx.onrender.com/orders");
      const data = await response.json();
      this.setState({ orders: data, loading: false });
    } catch (error) {
      console.error("Error fetching orders:", error);
      this.setState({ loading: false });
    }
  };

  render() {
    const { orders, loading } = this.state;

    if (loading) return <h2 className="loading-text">Loading Orders...</h2>;

    return (
      <div className="delivery-dashboard">
        <h1>🚚 Delivery Dashboard</h1>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <table className="order-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Food Item</th>
                <th>Quantity</th>
                <th>Total Price</th>
                <th>Payment</th>
                <th>Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order.userName}</td>
                  <td>{order.foodName}</td>
                  <td>{order.quantity}</td>
                  <td>₹{order.totalPrice}</td>
                  <td>{order.paymentMethod}</td>
                  <td className="address-col">{order.address}</td>
                  <td>
                    <span className={`status-badge ${order.orderStatus.toLowerCase().replace(/\s/g, "-")}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    );
  }
}

export default DeliveryDashboard;
