package com.example.vishwaraksha.service;

import com.example.vishwaraksha.dto.OrderCreateRequest;
import com.example.vishwaraksha.dto.OrderItemRequest;
import com.example.vishwaraksha.dto.OrderStatisticsDTO;
import com.example.vishwaraksha.exception.ResourceNotFoundException;
import com.example.vishwaraksha.model.*;
import com.example.vishwaraksha.repository.OrderRepository;
import com.example.vishwaraksha.repository.ProductRepository;
import com.example.vishwaraksha.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.Predicate;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

import com.itextpdf.text.*;
import com.itextpdf.text.pdf.*;
import com.itextpdf.text.pdf.draw.LineSeparator;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    private final String BASE_URL = "http://localhost:8082";

    // ======================== USER METHODS ========================
    @Transactional(readOnly = true)
    public List<Order> getUserOrders(Long userId) {
        List<Order> orders = orderRepository.findByUserIdOrderByOrderDateDesc(userId);
        orders.forEach(this::initializeOrderRelations);
        return orders;
    }

    @Transactional(readOnly = true)
    public Order getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id: " + id));
        initializeOrderRelations(order);
        return order;
    }

    @Transactional
    public Order createOrder(OrderCreateRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found with id: " + request.getUserId()));

        Order order = new Order();

        order.setUser(user);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(OrderStatus.PENDING);
        order.setPaymentMethod(request.getPaymentMethod());
        order.setPaymentStatus(PaymentStatus.PENDING);

        order.setDeliveryAddress(request.getAddress());
        order.setDeliveryCity(request.getCity());
        order.setDeliveryPinCode(request.getPinCode());
        order.setDeliveryPhone(request.getPhone());

        List<OrderItem> items = new ArrayList<>();

        for (OrderItemRequest itemReq : request.getItems()) {

            Product product = productRepository.findById(itemReq.getProductId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Product not found with id: " + itemReq.getProductId()));

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProduct(product);
            item.setQuantity(itemReq.getQuantity());
            item.setPrice(itemReq.getPrice());
            items.add(item);
        }

        order.setItems(items);

        BigDecimal total = items.stream()
                .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        if (request.getTotalAmount().compareTo(total) != 0) {
            throw new IllegalArgumentException("Total amount does not match sum of item prices.");
        }

        order.setTotalAmount(total);
        return orderRepository.save(order);
    }

    @Transactional
    public Order cancelOrder(Long orderId) {
        Order order = getOrderById(orderId);

        if (order.getStatus() == OrderStatus.DELIVERED
                || order.getStatus() == OrderStatus.CANCELLED) {
            throw new IllegalStateException(
                    "Cannot cancel order with status: " + order.getStatus());
        }

        order.setStatus(OrderStatus.CANCELLED);
        order.setPaymentStatus(PaymentStatus.CANCELLED);

        return orderRepository.save(order);
    }

    // ======================== ADMIN METHODS ========================
    @Transactional(readOnly = true)
    public Page<Order> getAllOrders(String status, LocalDate startDate,
                                    LocalDate endDate, int page, int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("orderDate").descending());

        Specification<Order> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (status != null && !status.equalsIgnoreCase("ALL")) {
                try {
                    predicates.add(cb.equal(root.get("status"),
                            OrderStatus.valueOf(status)));
                } catch (Exception ignored) {
                }
            }

            if (startDate != null)
                predicates.add(cb.greaterThanOrEqualTo(
                        root.get("orderDate"), startDate.atStartOfDay()));

            if (endDate != null)
                predicates.add(cb.lessThanOrEqualTo(
                        root.get("orderDate"), endDate.atTime(23, 59, 59)));

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        Page<Order> orders = orderRepository.findAll(spec, pageable);
        orders.forEach(this::initializeOrderRelations);
        return orders;
    }

    @Transactional(readOnly = true)
    public List<Order> getAllOrdersList() {
        List<Order> orders = orderRepository.findAll(Sort.by("orderDate").descending());
        orders.forEach(this::initializeOrderRelations);
        return orders;
    }

    @Transactional
    public Order updateOrderStatus(Long orderId, OrderStatus newStatus) {
        Order order = getOrderById(orderId);

        if (newStatus != null) {
            order.setStatus(newStatus);
            if (newStatus == OrderStatus.DELIVERED) {
                order.setPaymentStatus(PaymentStatus.PAID);
            }
        }
        return orderRepository.save(order);
    }

    @Transactional
    public void deleteOrder(Long orderId) {
        Order order = getOrderById(orderId);
        orderRepository.delete(order);
    }

    @Transactional(readOnly = true)
    public List<Order> getOrdersByStatus(String status) {

        if (status == null || status.equalsIgnoreCase("ALL")) {
            return getAllOrdersList();
        }

        try {
            OrderStatus st = OrderStatus.valueOf(status.toUpperCase());
            List<Order> orders =
                    orderRepository.findByStatusOrderByOrderDateDesc(st);

            orders.forEach(this::initializeOrderRelations);
            return orders;

        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid order status: " + status);
        }
    }

    @Transactional(readOnly = true)
    public List<Order> getOrdersByDateRange(LocalDate startDate, LocalDate endDate) {

        if (startDate == null || endDate == null) return new ArrayList<>();

        List<Order> orders =
                orderRepository.findByOrderDateBetweenOrderByOrderDateDesc(
                        startDate.atStartOfDay(),
                        endDate.atTime(23, 59, 59));

        orders.forEach(this::initializeOrderRelations);

        return orders;
    }

    @Transactional(readOnly = true)
    public List<Order> searchOrders(String query) {

        if (query == null || query.isEmpty()) return new ArrayList<>();

        String q = query.toLowerCase();

        List<Order> orders = orderRepository.findAll();
        List<Order> filtered = new ArrayList<>();

        for (Order o : orders) {
            initializeOrderRelations(o);

            boolean match =
                    o.getId().toString().contains(q)
                    || (o.getUser() != null &&
                       (o.getUser().getName().toLowerCase().contains(q)
                     || o.getUser().getEmail().toLowerCase().contains(q)))
                    || (o.getDeliveryPhone() != null &&
                        o.getDeliveryPhone().contains(q));

            if (match) filtered.add(o);
        }

        return filtered;
    }

    // ======================== ORDER STATISTICS ========================
    @Transactional(readOnly = true)
    public OrderStatisticsDTO getOrderStatistics() {

        long totalOrders = orderRepository.count();
        BigDecimal totalRevenue =
                orderRepository.sumTotalRevenue().orElse(BigDecimal.ZERO);

        long pending = orderRepository.countByStatus(OrderStatus.PENDING);
        long confirmed = orderRepository.countByStatus(OrderStatus.CONFIRMED);
        long shipped = orderRepository.countByStatus(OrderStatus.SHIPPED);
        long delivered = orderRepository.countByStatus(OrderStatus.DELIVERED);
        long cancelled = orderRepository.countByStatus(OrderStatus.CANCELLED);

        return new OrderStatisticsDTO(
                totalOrders,
                totalRevenue,
                pending,
                confirmed,
                shipped,
                delivered,
                cancelled
        );
    }

    // ======================== UTIL: FIX IMAGE URL ========================
    private void initializeOrderRelations(Order order) {

        if (order.getUser() != null) order.getUser().getName();

        if (order.getItems() != null) {

            order.getItems().forEach(item -> {

                Product p = item.getProduct();
                if (p == null) return;

                p.getName();
                p.getDescription();
                p.getPrice();
                p.getWeight();

                if (p.getImages() != null) p.getImages().size();

                if (p.getImages() != null && !p.getImages().isEmpty()) {

                    String img = p.getImages().get(0);

                    if (img.startsWith("http")) {
                        p.setImage(img);
                    } else {
                        p.setImage(BASE_URL + img);
                    }

                } else {
                    p.setImage("https://via.placeholder.com/500x500?text="
                            + p.getName().replace(" ", "+"));
                }
            });
        }
    }


    // ======================== PDF GENERATION ========================
    @Transactional(readOnly = true)
    public ByteArrayInputStream generateStyledSelectedBillsPdf(List<Long> orderIds) {

        List<Order> orders = orderRepository.findAllById(orderIds);

        if (orders.isEmpty())
            throw new ResourceNotFoundException("No orders found for the given IDs.");

        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {

            Document document = new Document(PageSize.A4, 40, 40, 40, 40);
            PdfWriter.getInstance(document, out);
            document.open();

            Font titleFont = new Font(Font.FontFamily.HELVETICA, 18, Font.BOLD);
            Font headerFont = new Font(Font.FontFamily.HELVETICA, 12, Font.BOLD);
            Font textFont = new Font(Font.FontFamily.HELVETICA, 11);
            Font boldFont = new Font(Font.FontFamily.HELVETICA, 11, Font.BOLD);

            for (int i = 0; i < orders.size(); i++) {

                Order order = orders.get(i);

                try {
                    Image logo = Image.getInstance("src/main/resources/static/logo.png");
                    logo.scaleToFit(100, 100);
                    logo.setAlignment(Element.ALIGN_CENTER);
                    document.add(logo);
                } catch (Exception ignored) {}

                Paragraph company = new Paragraph("VISHWARAKSHA", titleFont);
                company.setAlignment(Element.ALIGN_CENTER);
                document.add(company);

                Paragraph address = new Paragraph(
                        "Sri Raghavendra Soap Nut Works, Siddanahalli Puravara Post,\n" +
                        "Madhugiri Taluk, Kodigenahalli Main Road, Tumkur, Karnataka - 572175",
                        textFont);
                address.setAlignment(Element.ALIGN_CENTER);
                document.add(address);

                Paragraph contact = new Paragraph(
                        "Phone: 7019327963   |   GSTIN: 29BOLPJ8395F1Z9\n\n",
                        textFont);
                contact.setAlignment(Element.ALIGN_CENTER);
                document.add(contact);

                document.add(new Paragraph("Customer Name: " + order.getUser().getName(), textFont));
                document.add(new Paragraph("Customer Phone: " + order.getDeliveryPhone(), textFont));
                document.add(new Paragraph("Address: " + order.getDeliveryAddress() + ", "
                        + order.getDeliveryCity() + " - " + order.getDeliveryPinCode(), textFont));
                document.add(new Paragraph("Order No: " + order.getId(), textFont));
                document.add(new Paragraph("Order Date: "
                        + order.getOrderDate().toString().replace("T", " "),
                        textFont));
                document.add(Chunk.NEWLINE);

                PdfPTable table = new PdfPTable(new float[]{4, 1, 2});
                table.setWidthPercentage(100);
                table.setSpacingBefore(10f);

                Stream.of("Item", "Qty", "Total (₹)").forEach(col -> {
                    PdfPCell cell = new PdfPCell(new Phrase(col, headerFont));
                    cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
                    cell.setHorizontalAlignment(Element.ALIGN_CENTER);
                    table.addCell(cell);
                });

                BigDecimal itemTotal = BigDecimal.ZERO;

                for (OrderItem item : order.getItems()) {
                    table.addCell(new Phrase(item.getProduct().getName(), textFont));
                    table.addCell(new Phrase(String.valueOf(item.getQuantity()), textFont));

                    BigDecimal lineTotal =
                            item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));

                    itemTotal = itemTotal.add(lineTotal);

                    table.addCell(new Phrase(String.format("%.2f", lineTotal), textFont));
                }

                document.add(table);

                document.add(new Paragraph("Subtotal: ₹" + itemTotal, boldFont));
                document.add(new Paragraph("Delivery Charge: ₹38.00", boldFont));
                document.add(new Paragraph("Grand Total: ₹"
                        + itemTotal.add(BigDecimal.valueOf(38)), headerFont));

                document.add(Chunk.NEWLINE);
                document.add(new LineSeparator());
                document.add(new Paragraph("Thank you for your purchase!", textFont));

                if (i < orders.size() - 1)
                    document.newPage();
            }

            document.close();
            return new ByteArrayInputStream(out.toByteArray());

        } catch (Exception e) {
            throw new RuntimeException("Error while generating PDF: " + e.getMessage(), e);
        }
    }
}
