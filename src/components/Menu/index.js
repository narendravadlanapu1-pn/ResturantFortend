import { Component } from "react";
import { Link } from "react-router-dom";
import "./index.css";

class Menu extends Component {
  state = {
    menuItems: [],
    loading: true,
    errorMsg: "",
  };

  async componentDidMount() {
    try {
      const response = await fetch(" https://resturantbackend-l9tx.onrender.com/menu");
      if (!response.ok) {
        throw new Error("Failed to fetch menu data");
      }
      const data = await response.json();
      this.setState({ menuItems: data, loading: false });
    } catch (error) {
      console.error("Error fetching menu:", error);
      this.setState({ errorMsg: "Unable to load menu items.", loading: false });
    }
  }

  render() {
    const { menuItems, loading, errorMsg } = this.state;

    if (loading) return <h2 className="loading">Loading menu...</h2>;
    if (errorMsg) return <h2 className="error">{errorMsg}</h2>;

    return (
      <div className="menu-container">
        <h1 className="menu-heading">Our Menu</h1>
        <div className="menu-grid">
          {menuItems.map((item) => (
            <Link
              to={`/menu/${item._id}`}
              key={item._id}
              className="menu-card-link"
            >
              <div className="menu-card">
                <img src={item.image} alt={item.name} className="menu-image" />
                <div className="menu-details">
                  <h3 className="menu-name">{item.name}</h3>
                  <p className="menu-description">{item.description}</p>
                  <p className="menu-price">₹{item.price}</p>
                  <button type="button" className="ordButton">
                    View Details
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }
}

export default Menu;
