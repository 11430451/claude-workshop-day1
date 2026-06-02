package com.insurance.dashboard.dto;

import java.math.BigDecimal;

public class PolicySummaryDto {
    private long totalPolicies;
    private long activePolicies;
    private long totalClaims;
    private long pendingClaims;
    private BigDecimal totalPremiumCollected;
    private BigDecimal totalClaimsValue;

    public PolicySummaryDto(long totalPolicies, long activePolicies, long totalClaims,
                            long pendingClaims, BigDecimal totalPremiumCollected, BigDecimal totalClaimsValue) {
        this.totalPolicies = totalPolicies;
        this.activePolicies = activePolicies;
        this.totalClaims = totalClaims;
        this.pendingClaims = pendingClaims;
        this.totalPremiumCollected = totalPremiumCollected;
        this.totalClaimsValue = totalClaimsValue;
    }

    public long getTotalPolicies() { return totalPolicies; }
    public long getActivePolicies() { return activePolicies; }
    public long getTotalClaims() { return totalClaims; }
    public long getPendingClaims() { return pendingClaims; }
    public BigDecimal getTotalPremiumCollected() { return totalPremiumCollected; }
    public BigDecimal getTotalClaimsValue() { return totalClaimsValue; }
}
