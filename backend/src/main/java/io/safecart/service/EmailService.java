package io.safecart.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@Slf4j
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendOtpEmail(String toEmail, String otp) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(toEmail);
            helper.setSubject("Your SafeCart Verification Code");
            helper.setFrom("security@safecart.io");

            String htmlContent = "<div style=\"font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;\">" +
                    "<div style=\"text-align: center; margin-bottom: 20px;\">" +
                    "<h2 style=\"color: #0f172a;\">SafeCart Security</h2>" +
                    "</div>" +
                    "<p style=\"color: #334155; font-size: 16px;\">Hello,</p>" +
                    "<p style=\"color: #334155; font-size: 16px;\">Your one-time verification code is:</p>" +
                    "<div style=\"text-align: center; margin: 30px 0;\">" +
                    "<span style=\"font-size: 32px; font-weight: bold; color: #10b981; letter-spacing: 5px; background: #ecfdf5; padding: 15px 30px; border-radius: 8px; border: 1px solid #a7f3d0;\">" + otp + "</span>" +
                    "</div>" +
                    "<p style=\"color: #64748b; font-size: 14px;\">This code is valid for 5 minutes. Please do not share it with anyone.</p>" +
                    "<hr style=\"border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;\" />" +
                    "<p style=\"color: #94a3b8; font-size: 12px; text-align: center;\">If you did not request this code, please secure your account immediately.</p>" +
                    "</div>";

            helper.setText(htmlContent, true);
            mailSender.send(message);
            
            log.info("[Email Service] Successfully sent OTP email to {}", toEmail);
        } catch (Exception e) {
            log.warn("[Email Service] Failed to send OTP email to {} via SMTP (Using dummy credentials?). The OTP was generated and is valid. Error: {}", toEmail, e.getMessage());
            // We swallow the exception here so the frontend demo flow doesn't break
            // The OTP is still securely stored in Redis and printed in the OtpService logs.
        }
    }
}
