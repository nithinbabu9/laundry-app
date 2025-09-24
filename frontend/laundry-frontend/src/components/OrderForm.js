import React, { useState } from "react";

function OrderForm({ addOrder }) {
  const [customerName, setCustomerName] = useState("");
  const [clothType, setClothType] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName || !clothType || !serviceType || !price) return;

    // Create new order object
    const newOrder = {
      customerName,
      clothType,
      serviceType,
      price,
      status: "Pending" // default status
    };

    addOrder(newOrder);

    // Reset form
    setCustomerName("");
    setClothType("");
    setServiceType("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Order</h2>
      <input
        type="text"
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Cloth Type"
        value={clothType}
        onChange={(e) => setClothType(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Service Type"
        value={serviceType}
        onChange={(e) => setServiceType(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <button type="submit">Add Order</button>
    </form>
  );
}

export default OrderForm;
