import React from "react";

// Map service types to icons + colors
const serviceStyles = {
  Wash: { icon: "🧼", color: "text-primary" },
  Iron: { icon: "🔥", color: "text-warning" },
  "Dry Clean": { icon: "🧴", color: "text-success" }
};

function OrderList({ orders }) {
  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">🧺 Laundry Orders</h2>

      {orders.length === 0 ? (
        <div className="alert alert-info text-center">No orders yet.</div>
      ) : (
        <div className="row">
          {orders.map((order) => (
            <div key={order.id} className="col-md-6 mb-4">
              <div className="card shadow-lg border-0 rounded-3">
                <div className="card-header bg-dark text-white">
                  <h5 className="mb-0">👤 {order.customerName}</h5>
                </div>

                <div className="card-body">
                  <h6 className="text-muted">🆔 Order ID: {order.id}</h6>

                  <table className="table table-hover mt-3 align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Cloth</th>
                        <th>Service</th>
                        <th>Qty</th>
                        <th>Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items &&
                        order.items.map((item) => {
                          const style = serviceStyles[item.serviceType] || {};
                          return (
                            <tr key={item.id}>
                              <td>{item.clothType}</td>
                              <td className={style.color}>
                                {style.icon} {item.serviceType}
                              </td>
                              <td>{item.quantity}</td>
                              <td>
                                <span className="badge bg-success">
                                  💲{item.price}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>

                  <div className="text-end mt-3">
                    <h5 className="fw-bold">
                      Total:{" "}
                      <span className="badge bg-primary fs-6">
                        💲{order.totalPrice}
                      </span>
                    </h5>
                  </div>
                </div>

                <div className="card-footer text-muted text-end">
                  ✅ Status: <span className="text-success fw-bold">Completed</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderList;
