package io.safecart.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.concurrent.TimeUnit;

@Service
@Slf4j
@RequiredArgsConstructor
public class OtpService {

    private final StringRedisTemplate redisTemplate;
    private final SecureRandom secureRandom = new SecureRandom();
    private static final String OTP_PREFIX = "OTP:";
    private static final long OTP_VALIDITY_MINUTES = 5;

    public String generateAndStoreOtp(String email) {
        // Generate a 6-digit OTP
        int otpNum = 100000 + secureRandom.nextInt(900000);
        String otp = String.valueOf(otpNum);

        // Store in Redis with expiration
        redisTemplate.opsForValue().set(OTP_PREFIX + email, otp, OTP_VALIDITY_MINUTES, TimeUnit.MINUTES);
        log.info("[OTP Service] Generated new OTP for {}. Valid for {} minutes. (CODE: {})", email, OTP_VALIDITY_MINUTES, otp);
        
        return otp;
    }

    public boolean verifyOtp(String email, String enteredOtp) {
        String storedOtp = redisTemplate.opsForValue().get(OTP_PREFIX + email);
        if (storedOtp != null && storedOtp.equals(enteredOtp)) {
            // Delete OTP after successful verification to prevent reuse
            redisTemplate.delete(OTP_PREFIX + email);
            log.info("[OTP Service] OTP verified successfully for {}", email);
            return true;
        }
        log.warn("[OTP Service] OTP verification failed for {}. Entered: {}", email, enteredOtp);
        return false;
    }
}
