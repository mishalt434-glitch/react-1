import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function CartPage() {

  const { cart, increaseQty, decreaseQty, removeItem } = useContext(CartContext);

  const total = cart.reduce((acc, item) => {
    return acc + item.price * item.qty;
  }, 0);

  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          gap: "2rem",
          padding: "2rem",
        }}
      >

        <div style={{ flex: 3 }}>
          <h2>Your Cart</h2>
          <hr />

          {cart.length === 0 && (
            <p style={{ marginTop: "2rem", color: "gray" }}>
              Your cart is empty 😢
            </p>
          )}

          {cart.map((item) => {
            return (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "1rem",
                  marginTop: "1rem",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "80px", borderRadius: "8px" }}
                />

                <div>
                  <h3>{item.title.slice(0, 20)}...</h3>
                  <p>${item.price}</p>

                  <div>
                    <button onClick={() => decreaseQty(item.id)}>➖</button>

                    <span style={{ margin: "0 10px" }}>{item.qty}</span>

                    <button onClick={() => increaseQty(item.id)}>➕</button>
                  </div>
                </div>

                <div>
                  <p>Total: ${item.price * item.qty}</p>

                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      marginTop: "8px",
                      padding: "5px 10px",
                      background: "red",
                      border: "none",
                      color: "#fff",
                      cursor: "pointer",
                      borderRadius: "4px",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            flex: 1,
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1rem",
            height: "fit-content",
          }}
        >
          <h2>Summary</h2>
          <hr />

          {cart.map((item) => {
            return (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "6px",
                  padding: "6px 0",
                }}
              >
                <span>{item.title}</span>
                <span>${item.price * item.qty}</span>
              </div>
            );
          })}

          <hr />

          <h3 style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </h3>

          <button
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "1rem",
              background: "black",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}