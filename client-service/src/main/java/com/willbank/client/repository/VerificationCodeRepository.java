package com.willbank.client.repository;

import com.willbank.client.entity.VerificationCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface VerificationCodeRepository extends JpaRepository<VerificationCode, Long> {
    
    Optional<VerificationCode> findByEmailAndCodeAndTypeAndUsedFalse(
        String email, 
        String code, 
        VerificationCode.CodeType type
    );
    
    List<VerificationCode> findByEmailAndType(String email, VerificationCode.CodeType type);
    
    void deleteByExpiresAtBefore(LocalDateTime dateTime);
    
    void deleteByEmailAndType(String email, VerificationCode.CodeType type);
}
