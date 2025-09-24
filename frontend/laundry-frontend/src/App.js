import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [orders, setOrders] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [newItems, setNewItems] = useState([
    { clothType: "Shirt", quantity: 1, services: { Wash: false, Iron: false, "Dry Clean": false } },
  ]);

  const clothOptions = ["Shirt", "Pant", "Saree"];
  const serviceOptions = ["Wash", "Iron", "Dry Clean"];
  const serviceColors = {
    Wash: "bg-blue-200 text-blue-800",
    Iron: "bg-yellow-200 text-yellow-800",
    "Dry Clean": "bg-purple-200 text-purple-800",
  };

  // Fetch orders from backend
  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:9092/api/orders");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const addItemRow = () => {
    setNewItems([
      ...newItems,
      { clothType: "Shirt", quantity: 1, services: { Wash: false, Iron: false, "Dry Clean": false } },
    ]);
  };

  const removeItemRow = (index) => {
    const itemsCopy = [...newItems];
    itemsCopy.splice(index, 1);
    setNewItems(itemsCopy);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const itemsPayload = [];

    newItems.forEach((item) => {
      serviceOptions.forEach((service) => {
        if (item.services[service]) {
          itemsPayload.push({
            clothType: item.clothType,
            serviceType: service,
            quantity: item.quantity,
          });
        }
      });
    });

    if (itemsPayload.length === 0) {
      alert("Select at least one service for your items!");
      return;
    }

    const payload = {
      customerName,
      items: itemsPayload,
    };

    try {
      await axios.post("http://localhost:9092/api/orders", payload);
      setCustomerName("");
      setNewItems([
        { clothType: "Shirt", quantity: 1, services: { Wash: false, Iron: false, "Dry Clean": false } },
      ]);
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-extrabold text-center mb-6">Laundry Orders</h1>

      {/* New Order Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 p-6 border rounded-xl shadow-lg bg-gray-50"
      >
        <h2 className="text-2xl font-semibold mb-4">Create New Order</h2>

        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="border p-2 mb-4 w-full rounded"
          required
        />

        {newItems.map((item, index) => (
          <div key={index} className="border p-4 rounded mb-4 bg-white shadow-sm">
            <div className="flex gap-2 items-center mb-2">
              <label className="font-semibold">Cloth Type:</label>
              <select
                value={item.clothType}
                onChange={(e) => {
                  const itemsCopy = [...newItems];
                  itemsCopy[index].clothType = e.target.value;
                  setNewItems(itemsCopy);
                }}
                className="border p-1 rounded"
              >
                {clothOptions.map((cloth) => (
                  <option key={cloth} value={cloth}>{cloth}</option>
                ))}
              </select>

              <label className="font-semibold">Quantity:</label>
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => {
                  const itemsCopy = [...newItems];
                  itemsCopy[index].quantity = parseInt(e.target.value);
                  setNewItems(itemsCopy);
                }}
                className="border p-1 w-20 rounded"
              />

              {index > 0 && (
                <button
                  type="button"
                  onClick={() => removeItemRow(index)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="flex gap-4">
              {serviceOptions.map((service) => (
                <label key={service} className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={item.services[service]}
                    onChange={(e) => {
                      const itemsCopy = [...newItems];
                      itemsCopy[index].services[service] = e.target.checked;
                      setNewItems(itemsCopy);
                    }}
                  />
                  {service}
                </label>
              ))}
            </div>
          </div>
        ))}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={addItemRow}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add Cloth
          </button>
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Submit Order
          </button>
        </div>
      </form>

      {/* Display Orders */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">All Orders</h2>
        {orders.map((order) => {
          const clothTotals = {};
          order.items.forEach((item) => {
            if (!clothTotals[item.clothType]) clothTotals[item.clothType] = 0;
            clothTotals[item.clothType] += item.price;
          });

          return (
            <div
              key={order.id}
              className="border rounded-xl p-4 mb-4 shadow-lg hover:shadow-2xl transition-shadow bg-white"
            >
              <h3 className="font-bold text-xl mb-2">Customer: {order.customerName}</h3>
              <p className="font-semibold mb-2">Total Price: ${order.totalPrice}</p>

              <div className="flex flex-col gap-2">
                {Object.keys(clothTotals).map((cloth) => (
                  <div key={cloth} className="border p-2 rounded-lg bg-gray-50">
                    <div className="flex justify-between font-semibold mb-1">
                      <span>{cloth}</span>
                      <span>Total: ${clothTotals[cloth]}</span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {order.items
                        .filter((i) => i.clothType === cloth)
                        .map((i) => (
                          <span
                            key={i.id}
                            className={`px-2 py-1 rounded-full text-sm font-medium ${serviceColors[i.serviceType]}`}
                          >
                            {i.serviceType} x {i.quantity} (${i.price})
                          </span>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
