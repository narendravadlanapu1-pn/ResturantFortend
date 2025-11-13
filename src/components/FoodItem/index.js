import React, { Component } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./index.css";

// Wrapper for useNavigate + useParams in class component
function withRouter(ComponentClass) {
  return (props) => {
    const params = useParams();
    const navigate = useNavigate();
    return <ComponentClass {...props} params={params} navigate={navigate} />;
  };
}

class FoodItem extends Component {
  state = {
    foodDetails: null,
    recommended: [],
    loading: true,
    errorMsg: "",
  };

  componentDidMount() {
    this.fetchFoodData();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.params.id !== this.props.params.id) {
      this.fetchFoodData();
    }
  }

  fetchFoodData = async () => {
    const { id } = this.props.params;
    this.setState({ loading: true, errorMsg: "" });

    try {
      const response = await fetch(` https://resturantbackend-l9tx.onrender.com/menu/${id}`);
      const food = await response.json();

      const recResponse = await fetch(
        ` https://resturantbackend-l9tx.onrender.com/menu/${id}/recommendations`
      );
      const recommendations = await recResponse.json();

      this.setState({
        foodDetails: food,
        recommended: recommendations,
        loading: false,
      });
    } catch (error) {
      console.error("Error fetching food details:", error);
      this.setState({
        errorMsg: "Unable to load food details.",
        loading: false,
      });
    }
  };

  handleAddToCart = () => {
    const { foodDetails } = this.state;
    const { navigate } = this.props;

    // Redirect to cart page with item id
    navigate(`/cart/${foodDetails._id}`);
  };

  render() {
    const { foodDetails, recommended, loading, errorMsg } = this.state;

    if (loading) return <h2 className="loading">Loading food details...</h2>;
    if (errorMsg) return <h2 className="error">{errorMsg}</h2>;

    return (
      <div className="food-page-container">
        {/* --- Main Food Section --- */}
        <div className="food-detail-container">
          <img
            src={foodDetails.image}
            alt={foodDetails.name}
            className="food-detail-image"
          />
          <div className="food-detail-content">
            <h1 className="food-name">{foodDetails.name}</h1>
            <p className="food-category">Category: {foodDetails.category}</p>
            <p className="food-description">{foodDetails.description}</p>
            <h2 className="food-price">₹{foodDetails.price}</h2>
            <button className="ordButton" onClick={this.handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>

        {/* --- Recommendations --- */}
        {recommended.length > 0 && (
          <div className="recommendation-section">
            <h2 className="recommendation-heading">You may also like</h2>
            <div className="recommendation-grid">
              {recommended.map((item) => (
                <Link
                  key={item._id}
                  to={`/menu/${item._id}`}
                  className="recommend-card"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="recommend-image"
                  />
                  <h3 className="recommend-name">{item.name}</h3>
                  <p className="recommend-price">₹{item.price}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default withRouter(FoodItem);
