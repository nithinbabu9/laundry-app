package com.example.laundry;

import java.util.List;

public class CreateOrderRequest {
    private String customerName;
    private List<ItemDTO> items;

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public List<ItemDTO> getItems() { return items; }
    public void setItems(List<ItemDTO> items) { this.items = items; }

    public static class ItemDTO {
        private String clothType;
        private String serviceType;
        private int quantity;

        public String getClothType() { return clothType; }
        public void setClothType(String clothType) { this.clothType = clothType; }

        public String getServiceType() { return serviceType; }
        public void setServiceType(String serviceType) { this.serviceType = serviceType; }

        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
    }
}
