package com.insurance.dashboard.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "claims")
public class Claim {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String claimNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "policy_id", nullable = false)
    private Policy policy;

    @Column(nullable = false)
    private String status;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal claimAmount;

    @Column(nullable = false)
    private LocalDateTime filedAt;

    public Long getId() { return id; }
    public String getClaimNumber() { return claimNumber; }
    public Policy getPolicy() { return policy; }
    public String getStatus() { return status; }
    public BigDecimal getClaimAmount() { return claimAmount; }
    public LocalDateTime getFiledAt() { return filedAt; }

    public void setId(Long id) { this.id = id; }
    public void setClaimNumber(String claimNumber) { this.claimNumber = claimNumber; }
    public void setPolicy(Policy policy) { this.policy = policy; }
    public void setStatus(String status) { this.status = status; }
    public void setClaimAmount(BigDecimal claimAmount) { this.claimAmount = claimAmount; }
    public void setFiledAt(LocalDateTime filedAt) { this.filedAt = filedAt; }
}
