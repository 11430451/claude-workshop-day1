package com.insurance.dashboard.dto;

import com.insurance.dashboard.model.Transaction;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TransactionDto {
    private Long id;
    private String policyNumber;
    private String holderName;
    private String type;
    private BigDecimal amount;
    private LocalDateTime transactionDate;
    private String status;
    private String description;

    public static TransactionDto from(Transaction t) {
        TransactionDto dto = new TransactionDto();
        dto.id = t.getId();
        dto.policyNumber = t.getPolicy().getPolicyNumber();
        dto.holderName = t.getPolicy().getHolderName();
        dto.type = t.getType();
        dto.amount = t.getAmount();
        dto.transactionDate = t.getTransactionDate();
        dto.status = t.getStatus();
        dto.description = t.getDescription();
        return dto;
    }

    public Long getId() { return id; }
    public String getPolicyNumber() { return policyNumber; }
    public String getHolderName() { return holderName; }
    public String getType() { return type; }
    public BigDecimal getAmount() { return amount; }
    public LocalDateTime getTransactionDate() { return transactionDate; }
    public String getStatus() { return status; }
    public String getDescription() { return description; }
}
