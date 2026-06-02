package com.insurance.dashboard.service;

import com.insurance.dashboard.dto.*;
import com.insurance.dashboard.model.Policy;
import com.insurance.dashboard.model.Transaction;
import com.insurance.dashboard.repository.ClaimRepository;
import com.insurance.dashboard.repository.PolicyRepository;
import com.insurance.dashboard.repository.TransactionRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DashboardServiceTest {

    @Mock PolicyRepository policyRepo;
    @Mock ClaimRepository  claimRepo;
    @Mock TransactionRepository txRepo;

    @InjectMocks DashboardService service;

    // ─────────────────────────────────────────────────────────────────────
    // getSummary
    // ─────────────────────────────────────────────────────────────────────

    @Test
    void getSummary_returnsAggregatedKpis() {
        when(policyRepo.count()).thenReturn(50L);
        when(policyRepo.countByStatus("ACTIVE")).thenReturn(41L);
        when(claimRepo.count()).thenReturn(61L);
        when(claimRepo.countByStatus("PENDING")).thenReturn(19L);
        when(txRepo.sumCompletedPremiums()).thenReturn(new BigDecimal("20050.00"));
        when(claimRepo.aggregateByPolicyCategory()).thenReturn(List.<Object[]>of(
                new Object[]{"HEALTH", 20L, new BigDecimal("244350.00")},
                new Object[]{"AUTO",   16L, new BigDecimal("129100.00")}
        ));

        PolicySummaryDto dto = service.getSummary();

        assertThat(dto.getTotalPolicies()).isEqualTo(50L);
        assertThat(dto.getActivePolicies()).isEqualTo(41L);
        assertThat(dto.getTotalClaims()).isEqualTo(61L);
        assertThat(dto.getPendingClaims()).isEqualTo(19L);
        assertThat(dto.getTotalPremiumCollected()).isEqualByComparingTo("20050.00");
        // totalClaimsValue = 244350 + 129100
        assertThat(dto.getTotalClaimsValue()).isEqualByComparingTo("373450.00");
    }

    @Test
    void getSummary_withNoClaimsReturnsZeroClaimsValue() {
        when(policyRepo.count()).thenReturn(5L);
        when(policyRepo.countByStatus("ACTIVE")).thenReturn(5L);
        when(claimRepo.count()).thenReturn(0L);
        when(claimRepo.countByStatus("PENDING")).thenReturn(0L);
        when(txRepo.sumCompletedPremiums()).thenReturn(BigDecimal.ZERO);
        when(claimRepo.aggregateByPolicyCategory()).thenReturn(List.of());

        PolicySummaryDto dto = service.getSummary();

        assertThat(dto.getTotalClaimsValue()).isEqualByComparingTo(BigDecimal.ZERO);
    }

    // ─────────────────────────────────────────────────────────────────────
    // getCategoryAnalysis
    // ─────────────────────────────────────────────────────────────────────

    @Test
    void getCategoryAnalysis_mergesPolicyAndClaimDataByCategory() {
        when(policyRepo.aggregateByCategory()).thenReturn(List.<Object[]>of(
                new Object[]{"AUTO",   13L, new BigDecimal("3880.00"),  new BigDecimal("465600.00"), new BigDecimal("422800.00")},
                new Object[]{"HEALTH", 14L, new BigDecimal("6200.00"),  new BigDecimal("744000.00"), new BigDecimal("672500.00")}
        ));
        when(claimRepo.aggregateByPolicyCategory()).thenReturn(List.<Object[]>of(
                new Object[]{"AUTO",   16L, new BigDecimal("129100.00")},
                new Object[]{"HEALTH", 20L, new BigDecimal("244350.00")}
        ));

        List<CategoryAnalysisDto> result = service.getCategoryAnalysis();

        assertThat(result).hasSize(2);

        CategoryAnalysisDto auto = result.stream()
                .filter(d -> "AUTO".equals(d.getCategory())).findFirst().orElseThrow();
        assertThat(auto.getPolicyCount()).isEqualTo(13L);
        assertThat(auto.getClaimCount()).isEqualTo(16L);
        assertThat(auto.getTotalPremium()).isEqualByComparingTo("3880.00");
        assertThat(auto.getTotalClaimsValue()).isEqualByComparingTo("129100.00");

        CategoryAnalysisDto health = result.stream()
                .filter(d -> "HEALTH".equals(d.getCategory())).findFirst().orElseThrow();
        assertThat(health.getPolicyCount()).isEqualTo(14L);
        assertThat(health.getClaimCount()).isEqualTo(20L);
    }

    @Test
    void getCategoryAnalysis_categoryWithNoClaimsDefaultsToZero() {
        when(policyRepo.aggregateByCategory()).thenReturn(List.<Object[]>of(
                new Object[]{"LIFE", 11L, new BigDecimal("2065.00"), new BigDecimal("247800.00"), new BigDecimal("223900.00")}
        ));
        when(claimRepo.aggregateByPolicyCategory()).thenReturn(List.of());

        List<CategoryAnalysisDto> result = service.getCategoryAnalysis();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getClaimCount()).isZero();
        assertThat(result.get(0).getTotalClaimsValue()).isEqualByComparingTo(BigDecimal.ZERO);
    }

    @Test
    void getCategoryAnalysis_emptyReposReturnEmptyList() {
        when(policyRepo.aggregateByCategory()).thenReturn(List.of());
        when(claimRepo.aggregateByPolicyCategory()).thenReturn(List.of());

        assertThat(service.getCategoryAnalysis()).isEmpty();
    }

    // ─────────────────────────────────────────────────────────────────────
    // getBudgetComparison
    // ─────────────────────────────────────────────────────────────────────

    @Test
    void getBudgetComparison_calculatesVarianceAndPercent() {
        when(policyRepo.aggregateByCategory()).thenReturn(List.<Object[]>of(
                new Object[]{"AUTO", 13L, new BigDecimal("3880.00"),
                        new BigDecimal("465600.00"), new BigDecimal("422800.00")}
        ));

        List<BudgetComparisonDto> result = service.getBudgetComparison();

        assertThat(result).hasSize(1);
        BudgetComparisonDto dto = result.get(0);
        assertThat(dto.getCategory()).isEqualTo("AUTO");
        assertThat(dto.getBudgeted()).isEqualByComparingTo("465600.00");
        assertThat(dto.getActual()).isEqualByComparingTo("422800.00");
        assertThat(dto.getVariance()).isEqualByComparingTo("42800.00");
        assertThat(dto.getVariancePct()).isEqualByComparingTo("9.19");
    }

    @Test
    void getBudgetComparison_actualExceedsBudgetGivesNegativeVariance() {
        when(policyRepo.aggregateByCategory()).thenReturn(List.<Object[]>of(
                new Object[]{"HOME", 12L, new BigDecimal("2430.00"),
                        new BigDecimal("100000.00"), new BigDecimal("110000.00")}
        ));

        BudgetComparisonDto dto = service.getBudgetComparison().get(0);

        assertThat(dto.getVariance()).isNegative();
        assertThat(dto.getVariancePct()).isNegative();
    }

    @Test
    void getBudgetComparison_zeroBudgetDoesNotThrowAndReturnsZeroPct() {
        when(policyRepo.aggregateByCategory()).thenReturn(List.<Object[]>of(
                new Object[]{"TEST", 1L, BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ONE}
        ));

        assertThatCode(() -> service.getBudgetComparison()).doesNotThrowAnyException();
        assertThat(service.getBudgetComparison().get(0).getVariancePct())
                .isEqualByComparingTo(BigDecimal.ZERO);
    }

    // ─────────────────────────────────────────────────────────────────────
    // getTransactions
    // ─────────────────────────────────────────────────────────────────────

    @Test
    void getTransactions_returnsPagedDtos() {
        Transaction tx = buildTransaction();
        Page<Transaction> page = new PageImpl<>(List.of(tx), PageRequest.of(0, 10), 1);
        when(txRepo.findFiltered(isNull(), isNull(), isNull(), any())).thenReturn(page);

        Page<TransactionDto> result = service.getTransactions(0, 10, null, null, null);

        assertThat(result.getTotalElements()).isEqualTo(1);
        TransactionDto dto = result.getContent().get(0);
        assertThat(dto.getPolicyNumber()).isEqualTo("POL-H-001");
        assertThat(dto.getHolderName()).isEqualTo("Alice Johnson");
        assertThat(dto.getType()).isEqualTo("PREMIUM");
        assertThat(dto.getAmount()).isEqualByComparingTo("450.00");
        assertThat(dto.getStatus()).isEqualTo("COMPLETED");
    }

    @Test
    void getTransactions_blankSearchIsNormalisedToNull() {
        when(txRepo.findFiltered(isNull(), isNull(), isNull(), any())).thenReturn(Page.empty());

        service.getTransactions(0, 10, null, null, "   ");

        verify(txRepo).findFiltered(isNull(), isNull(), isNull(), any());
    }

    @Test
    void getTransactions_withDateRangePassesDatesToRepository() {
        LocalDateTime start = LocalDate.of(2026, 3, 1).atStartOfDay();
        LocalDateTime end   = LocalDate.of(2026, 3, 31).atTime(23, 59, 59);
        when(txRepo.findFiltered(eq(start), eq(end), isNull(), any())).thenReturn(Page.empty());

        service.getTransactions(0, 10, start, end, null);

        verify(txRepo).findFiltered(eq(start), eq(end), isNull(), any());
    }

    @Test
    void getTransactions_withSearchPassesTermToRepository() {
        when(txRepo.findFiltered(isNull(), isNull(), eq("alice"), any())).thenReturn(Page.empty());

        service.getTransactions(0, 10, null, null, "alice");

        verify(txRepo).findFiltered(isNull(), isNull(), eq("alice"), any());
    }

    @Test
    void getTransactions_searchTermIsTrimmed() {
        when(txRepo.findFiltered(isNull(), isNull(), eq("alice"), any())).thenReturn(Page.empty());

        service.getTransactions(0, 10, null, null, "  alice  ");

        verify(txRepo).findFiltered(isNull(), isNull(), eq("alice"), any());
    }

    // ─────────────────────────────────────────────────────────────────────
    // searchPolicies
    // ─────────────────────────────────────────────────────────────────────

    @Test
    void searchPolicies_returnsMatchingPolicies() {
        Policy p = buildPolicy();
        when(policyRepo.search(eq("alice"), any())).thenReturn(List.of(p));

        List<PolicyDto> result = service.searchPolicies("alice");

        assertThat(result).hasSize(1);
        PolicyDto dto = result.get(0);
        assertThat(dto.getHolderName()).isEqualTo("Alice Johnson");
        assertThat(dto.getPolicyNumber()).isEqualTo("POL-H-001");
        assertThat(dto.getCategory()).isEqualTo("HEALTH");
        assertThat(dto.getStatus()).isEqualTo("ACTIVE");
        assertThat(dto.getPremiumAmount()).isEqualByComparingTo("450.00");
    }

    @Test
    void searchPolicies_termIsTrimmedBeforeQuerying() {
        when(policyRepo.search(eq("alice"), any())).thenReturn(List.of());

        service.searchPolicies("  alice  ");

        verify(policyRepo).search(eq("alice"), any());
    }

    @Test
    void searchPolicies_blankTermReturnsEmptyWithoutQueryingRepo() {
        assertThat(service.searchPolicies("")).isEmpty();
        assertThat(service.searchPolicies("   ")).isEmpty();
        assertThat(service.searchPolicies(null)).isEmpty();

        verify(policyRepo, never()).search(any(), any());
    }

    @Test
    void searchPolicies_repoReturnsEmptyListWhenNoMatch() {
        when(policyRepo.search(eq("zzz"), any())).thenReturn(List.of());

        assertThat(service.searchPolicies("zzz")).isEmpty();
    }

    // ─────────────────────────────────────────────────────────────────────
    // Helpers
    // ─────────────────────────────────────────────────────────────────────

    private Policy buildPolicy() {
        Policy p = new Policy();
        p.setId(1L);
        p.setPolicyNumber("POL-H-001");
        p.setHolderName("Alice Johnson");
        p.setCategory("HEALTH");
        p.setStatus("ACTIVE");
        p.setPremiumAmount(new BigDecimal("450.00"));
        p.setCoverageAmount(new BigDecimal("500000.00"));
        p.setBudgetedAmount(new BigDecimal("54000.00"));
        p.setActualAmount(new BigDecimal("48200.00"));
        p.setStartDate(LocalDate.of(2024, 1, 1));
        p.setEndDate(LocalDate.of(2026, 12, 31));
        return p;
    }

    private Transaction buildTransaction() {
        Transaction t = new Transaction();
        t.setId(1L);
        t.setPolicy(buildPolicy());
        t.setType("PREMIUM");
        t.setAmount(new BigDecimal("450.00"));
        t.setTransactionDate(LocalDateTime.of(2026, 5, 1, 9, 0));
        t.setStatus("COMPLETED");
        t.setDescription("Monthly premium payment");
        return t;
    }
}
