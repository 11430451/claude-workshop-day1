package com.insurance.dashboard.dto;

import com.insurance.dashboard.model.Policy;
import java.math.BigDecimal;

public class PolicyDto {
    private Long id;
    private String policyNumber;
    private String holderName;
    private String category;
    private String status;
    private BigDecimal premiumAmount;

    public static PolicyDto from(Policy p) {
        PolicyDto dto = new PolicyDto();
        dto.id = p.getId();
        dto.policyNumber = p.getPolicyNumber();
        dto.holderName = p.getHolderName();
        dto.category = p.getCategory();
        dto.status = p.getStatus();
        dto.premiumAmount = p.getPremiumAmount();
        return dto;
    }

    public Long getId() { return id; }
    public String getPolicyNumber() { return policyNumber; }
    public String getHolderName() { return holderName; }
    public String getCategory() { return category; }
    public String getStatus() { return status; }
    public BigDecimal getPremiumAmount() { return premiumAmount; }
}
