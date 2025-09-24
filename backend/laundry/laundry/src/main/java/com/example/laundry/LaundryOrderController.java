package com.example.laundry;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import org.springframework.http.ResponseEntity;


@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class LaundryOrderController {

    @Autowired
    private LaundryOrderRepository orderRepository;

    @Autowired
    private LaundryServiceItemRepository itemRepository;

    // Price Map
    private static final Map<String, Map<String, Double>> priceMap = new HashMap<>();
    static {
        Map<String, Double> wash = new HashMap<>();
        wash.put("Shirt", 5.0); wash.put("Pant", 10.0); wash.put("Saree", 15.0);

        Map<String, Double> iron = new HashMap<>();
        iron.put("Shirt", 10.0); iron.put("Pant", 15.0); iron.put("Saree", 30.0);

        Map<String, Double> dry = new HashMap<>();
        dry.put("Shirt", 15.0); dry.put("Pant", 20.0); dry.put("Saree", 40.0);

        priceMap.put("Wash", wash);
        priceMap.put("Iron", iron);
        priceMap.put("Dry Clean", dry);
    }

    private double calculatePrice(String clothType, String serviceType, int quantity) {
        return priceMap.getOrDefault(serviceType, new HashMap<>())
                .getOrDefault(clothType, 0.0) * quantity;
    }

    // ✅ Create Order
    @PostMapping
    public LaundryOrder createOrder(@RequestBody CreateOrderRequest request) {
        LaundryOrder order = new LaundryOrder();
        order.setCustomerName(request.getCustomerName());

        double totalPrice = 0.0;
        List<LaundryServiceItem> items = new ArrayList<>();

        for (CreateOrderRequest.ItemDTO dto : request.getItems()) {
            LaundryServiceItem item = new LaundryServiceItem();
            item.setClothType(dto.getClothType());
            item.setServiceType(dto.getServiceType());
            item.setQuantity(dto.getQuantity());

            double itemPrice = calculatePrice(dto.getClothType(), dto.getServiceType(), dto.getQuantity());
            item.setPrice(itemPrice);
            totalPrice += itemPrice;

            item.setOrder(order);
            items.add(item);
        }

        order.setTotalPrice(totalPrice);
        order.setItems(items);

        return orderRepository.save(order);
    }

    // ✅ Get all orders
    @GetMapping
    public List<LaundryOrder> getAllOrders() {
        return orderRepository.findAll();
    }

    // ✅ Get by ID
    @GetMapping("/{id}")
    public LaundryOrder getOrderById(@PathVariable Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    // ✅ Update Order
    @PutMapping("/{id}")
    public LaundryOrder updateOrder(@PathVariable Long id, @RequestBody CreateOrderRequest request) {
        LaundryOrder order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setCustomerName(request.getCustomerName());

        // Remove old items
        itemRepository.deleteAll(order.getItems());
        order.getItems().clear();

        double totalPrice = 0.0;
        List<LaundryServiceItem> newItems = new ArrayList<>();

        for (CreateOrderRequest.ItemDTO dto : request.getItems()) {
            LaundryServiceItem item = new LaundryServiceItem();
            item.setClothType(dto.getClothType());
            item.setServiceType(dto.getServiceType());
            item.setQuantity(dto.getQuantity());

            double itemPrice = calculatePrice(dto.getClothType(), dto.getServiceType(), dto.getQuantity());
            item.setPrice(itemPrice);
            totalPrice += itemPrice;

            item.setOrder(order);
            newItems.add(item);
        }

        order.setTotalPrice(totalPrice);
        order.setItems(newItems);

        return orderRepository.save(order);
    }

    // ✅ Delete
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteOrder(@PathVariable Long id) {
        return orderRepository.findById(id).map(order -> {
            orderRepository.delete(order);   // ✅ orphanRemoval=true handles child cleanup
            return ResponseEntity.ok("Order deleted successfully");
        }).orElse(ResponseEntity.notFound().build());
    }


}
