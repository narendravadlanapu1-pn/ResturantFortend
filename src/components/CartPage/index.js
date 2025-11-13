import React, { Component } from "react";
import { useParams } from "react-router-dom";
import "./index.css";

// ✅ Wrapper to use useParams with class components
function withRouter(ComponentClass) {
  return (props) => <ComponentClass {...props} params={useParams()} />;
}

class CartPage extends Component {
  state = {
    food: null,
    quantity: 1,
    selectedPayment: "PhonePe",
    success: false,
  };

  componentDidMount() {
    this.fetchFoodItem();
  }

  fetchFoodItem = async () => {
    const { id } = this.props.params;
    try {
      const response = await fetch(` https://resturantbackend-l9tx.onrender.com/menu/${id}`);
      const data = await response.json();
      this.setState({ food: data });
    } catch (error) {
      console.error("Error fetching food item:", error);
    }
  };

  handleOrder = async () => {
    const { food, quantity, selectedPayment } = this.state;

    try {
      const response = await fetch(" https://resturantbackend-l9tx.onrender.com/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: "Narendra", // replace later with logged-in user
          foodId: food._id,
          foodName: food.name,
          quantity,
          pricePerItem: food.price,
          paymentMethod: selectedPayment,
        }),
      });

      if (response.ok) {
        this.setState({ success: true });

        // Optional: auto-close popup after 3s
        setTimeout(() => this.setState({ success: false }), 3000);
      } else {
        alert("Failed to place order!");
      }
    } catch (error) {
      console.error("Error placing order:", error);
    }
  };

  render() {
    const { food, quantity, selectedPayment, success } = this.state;

    if (!food) return <h2>Loading cart item...</h2>;

    const totalPrice = food.price * quantity;

    // Payment method images
    const paymentOptions = [
      { name: "PhonePe", img: "https://res.cloudinary.com/dcl6z3nux/image/upload/v1762925984/PhonePay_igfnoh.png" },
      { name: "Google Pay", img: "https://res.cloudinary.com/dcl6z3nux/image/upload/v1762926249/8dece15cc40aaf66ed47f6591b639d06_mqdjt8.jpg" },
      { name: "Visa", img: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" },
      { name: "Credit Card", img: "https://cdn-icons-png.flaticon.com/512/633/633611.png" },
      { name: "Paytm", img: "https://res.cloudinary.com/dcl6z3nux/image/upload/v1762926360/paytm-upi-transparent-icon-free-png_oqtwae.png" },
    ];

    return (
      <div className="cart-page">
        <h1>Your Cart</h1>

        <div className="cart-item">
          <img src={food.image} alt={food.name} className="cart-img" />
          <div className="cart-details">
            <h2>{food.name}</h2>
            <p>{food.description}</p>
            <p>Price: ₹{food.price}</p>

            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                this.setState({ quantity: parseInt(e.target.value) })
              }
            />

            <h3>Select Payment Method:</h3>
            <div className="payment-grid">
              {paymentOptions.map((option) => (
                <div
                  key={option.name}
                  className={`payment-card ${
                    selectedPayment === option.name ? "selected" : ""
                  }`}
                  onClick={() =>
                    this.setState({ selectedPayment: option.name })
                  }
                >
                  <img src={option.img} alt={option.name} />
                  <p>{option.name}</p>
                </div>
              ))}
            </div>

            <h3>Total: ₹{totalPrice}</h3>

            <button className="ordButton" onClick={this.handleOrder}>
              Place Order
            </button>
          </div>
        </div>

        {/* ✅ Success Popup */}
        {success && (
          <div className="success-overlay">
            <div className="success-popup">
              <h2> <img src="https://res.cloudinary.com/dcl6z3nux/image/upload/v1762928748/food-delivery-catering-fast-food-logo-icon-free-vector_vh2nha.jpg" alt="order-success-icon" className="order-success-icon"/>Order Placed Successfully!</h2>
              <p>
                Payment completed via <strong>{selectedPayment}</strong>
              </p>
              <button
                className="close-success"
                onClick={() => this.setState({ success: false })}
              >
                OK
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default withRouter(CartPage);
