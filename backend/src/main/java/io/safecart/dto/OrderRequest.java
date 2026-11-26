package io.safecart.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequest {
    private List<OrderItemDto> items;
    private AddressDto address;
    private String paymentMethod;
    private java.math.BigDecimal total;
    private java.math.BigDecimal subtotal;
    private java.math.BigDecimal discount;
    private java.math.BigDecimal deliveryFee;

    @Data
    public static class OrderItemDto {
        private String productId;
        private Integer quantity;
    }

    @Data
    public static class AddressDto {
        private String recipientName;
        private String phone;
        private String streetAddress;
        private String city;
        private String state;
        private String pincode;
    }
}
