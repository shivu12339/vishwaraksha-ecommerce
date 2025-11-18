package com.example.vishwaraksha.controller;

import com.example.vishwaraksha.dto.OrderStatisticsDTO;
import com.example.vishwaraksha.dto.OrderStatusUpdateRequest;
import com.example.vishwaraksha.model.Order;
import com.example.vishwaraksha.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.InputStreamResource;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.io.ByteArrayInputStream;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/admin/orders")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class AdminOrderController {

    private final OrderService orderService;

    // ✅ Get paginated orders
    @GetMapping
    public ResponseEntity<Page<Order>> getAllOrders(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Page<Order> orders = orderService.getAllOrders(status, startDate, endDate, page, size);
        return ResponseEntity.ok(orders);
    }

    // ✅ Get all orders as list
    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrdersList() {
        List<Order> orders = orderService.getAllOrdersList();
        return ResponseEntity.ok(orders);
    }

    // ✅ Get order by ID
    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        Order order = orderService.getOrderById(id);
        return ResponseEntity.ok(order);
    }

    // ✅ Update order status
    @PutMapping("/{id}/status")
    public ResponseEntity<Map<String, Object>> updateOrderStatus(
            @PathVariable Long id,
            @Valid @RequestBody OrderStatusUpdateRequest request) {
        Order order = orderService.updateOrderStatus(id, request.getStatus());
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Order status updated successfully");
        response.put("order", order);
        return ResponseEntity.ok(response);
    }

    // ✅ Order statistics
    @GetMapping("/statistics")
    public ResponseEntity<OrderStatisticsDTO> getOrderStatistics() {
        OrderStatisticsDTO statistics = orderService.getOrderStatistics();
        return ResponseEntity.ok(statistics);
    }

    // ✅ Orders by date range
    @GetMapping("/date-range")
    public ResponseEntity<List<Order>> getOrdersByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        List<Order> orders = orderService.getOrdersByDateRange(startDate, endDate);
        return ResponseEntity.ok(orders);
    }

    // ✅ Search orders
    @GetMapping("/search")
    public ResponseEntity<List<Order>> searchOrders(@RequestParam String query) {
        List<Order> orders = orderService.searchOrders(query);
        return ResponseEntity.ok(orders);
    }

    // ✅ Orders by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Order>> getOrdersByStatus(@PathVariable String status) {
        List<Order> orders = orderService.getOrdersByStatus(status);
        return ResponseEntity.ok(orders);
    }

    // ✅ Delete order
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Order deleted successfully");
        return ResponseEntity.ok(response);
    }

    // ✅ Download selected bills (POST)
    @PostMapping("/download/selected-bills")
    public ResponseEntity<InputStreamResource> downloadSelectedBills(@RequestBody List<Long> orderIds) {
        ByteArrayInputStream pdfStream = orderService.generateStyledSelectedBillsPdf(orderIds);
        HttpHeaders headers = new HttpHeaders();
        headers.add(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=Selected_Bills.pdf");

        return ResponseEntity.ok()
                .headers(headers)
                .contentType(MediaType.APPLICATION_PDF)
                .body(new InputStreamResource(pdfStream));
    }

    // ✅ Download selected bills (GET)
    @GetMapping("/download/selected-bills")
    public ResponseEntity<InputStreamResource> downloadSelectedBillsGet(@RequestParam List<Long> orderIds) {
        ByteArrayInputStream pdfStream = orderService.generateStyledSelectedBillsPdf(orderIds);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=Selected_Bills.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(new InputStreamResource(pdfStream));
    }
}
