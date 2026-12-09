package com.shopsphere.notification;

import com.shopsphere.order.CustomerOrder;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailNotificationService {
    private static final Logger log = LoggerFactory.getLogger(EmailNotificationService.class);
    private final JavaMailSender mailSender;
    @Value("${app.mail.from}") private String from;
    @Value("${app.mail.notification-to}") private String notificationTo;

    public EmailNotificationService(JavaMailSender mailSender) { this.mailSender = mailSender; }

    public void orderPlaced(CustomerOrder order) {
        send(order.getCustomerEmail(), "Your ShopSphere order #" + order.getId(),
             "Hi " + order.getCustomerName() + ",\n\nThank you for your order. Your order reference is #"
             + order.getId() + ". Total: " + order.getTotal() + ". Status: " + order.getStatus()
             + ".\n\nThis is a demo checkout; payment processing is not enabled yet.");
        send(notificationTo, "New ShopSphere order #" + order.getId(),
             "A new order was created. Customer: " + order.getCustomerEmail()
             + ". Total: " + order.getTotal() + ". Order ID: " + order.getId());
    }

    public void orderFailed(String customerEmail, String reason) {
        send(notificationTo, "ShopSphere order creation failed",
             "An order request failed. Customer email (if supplied): " + customerEmail
             + "\nReason: " + reason);
    }

    private void send(String to, String subject, String body) {
        if (to == null || to.isBlank() || to.equals("your-email@example.com")) {
            log.warn("Email recipient is not configured; skipping email to {}", to);
            return;
        }
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(from);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            mailSender.send(message);
        } catch (MailException ex) {
            // Email failure must not undo a successfully persisted order.
            log.error("Email delivery failed for recipient {}: {}", to, ex.getMessage());
        }
    }
}
