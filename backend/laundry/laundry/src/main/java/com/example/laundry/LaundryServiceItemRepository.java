package com.example.laundry;

import org.springframework.data.jpa.repository.JpaRepository;

public interface LaundryServiceItemRepository extends JpaRepository<LaundryServiceItem, Long> {
}
