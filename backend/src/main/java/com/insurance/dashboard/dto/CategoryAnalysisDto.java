package com.insurance.dashboard.dto;

import java.math.BigDecimal;

public class CategoryAnalysisDto {
    private String category;
    private long policyCount;
    private long claimCount;
    private BigDecimal totalPremium;
    private BigDecimal totalClaimsValue;

    public CategoryAnalysisDto(String category, long policyCount, long claimCount,
                               BigDecimal totalPremium, BigDecimal totalClaimsValue) {
        this.category = category;
        this.policyCount = policyCount;
        this.claimCount = claimCount;
        this.totalPremium = totalPremium;
        this.totalClaimsValue = totalClaimsValue;
    }

    public String getCategory() { return category; }
    public long getPolicyCount() { return policyCount; }
    public long getClaimCount() { return claimCount; }
    public BigDecimal getTotalPremium() { return totalPremium; }
    public BigDecimal getTotalClaimsValue() { return totalClaimsValue; }
}
