package com.insurance.dashboard.dto;

import java.math.BigDecimal;
import java.math.RoundingMode;

public class BudgetComparisonDto {
    private String category;
    private BigDecimal budgeted;
    private BigDecimal actual;
    private BigDecimal variance;
    private BigDecimal variancePct;

    public BudgetComparisonDto(String category, BigDecimal budgeted, BigDecimal actual) {
        this.category = category;
        this.budgeted = budgeted;
        this.actual = actual;
        this.variance = budgeted.subtract(actual);
        this.variancePct = budgeted.compareTo(BigDecimal.ZERO) != 0
                ? variance.divide(budgeted, 4, RoundingMode.HALF_UP).multiply(BigDecimal.valueOf(100)).setScale(2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;
    }

    public String getCategory() { return category; }
    public BigDecimal getBudgeted() { return budgeted; }
    public BigDecimal getActual() { return actual; }
    public BigDecimal getVariance() { return variance; }
    public BigDecimal getVariancePct() { return variancePct; }
}
