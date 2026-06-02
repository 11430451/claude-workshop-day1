package com.insurance.dashboard.service;

import com.insurance.dashboard.dto.*;
import com.insurance.dashboard.repository.ClaimRepository;
import com.insurance.dashboard.repository.PolicyRepository;
import com.insurance.dashboard.repository.TransactionRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class DashboardService {

    private final PolicyRepository policyRepo;
    private final ClaimRepository claimRepo;
    private final TransactionRepository txRepo;

    public DashboardService(PolicyRepository policyRepo, ClaimRepository claimRepo,
                            TransactionRepository txRepo) {
        this.policyRepo = policyRepo;
        this.claimRepo = claimRepo;
        this.txRepo = txRepo;
    }

    public PolicySummaryDto getSummary() {
        long totalPolicies = policyRepo.count();
        long activePolicies = policyRepo.countByStatus("ACTIVE");
        long totalClaims = claimRepo.count();
        long pendingClaims = claimRepo.countByStatus("PENDING");
        BigDecimal totalPremium = txRepo.sumCompletedPremiums();
        BigDecimal totalClaimsValue = claimRepo.aggregateByPolicyCategory().stream()
                .map(row -> (BigDecimal) row[2])
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        return new PolicySummaryDto(totalPolicies, activePolicies, totalClaims,
                pendingClaims, totalPremium, totalClaimsValue);
    }

    public List<CategoryAnalysisDto> getCategoryAnalysis() {
        List<Object[]> policyRows = policyRepo.aggregateByCategory();
        List<Object[]> claimRows = claimRepo.aggregateByPolicyCategory();

        Map<String, long[]> claimMap = new HashMap<>();
        Map<String, BigDecimal> claimValueMap = new HashMap<>();
        for (Object[] row : claimRows) {
            String cat = (String) row[0];
            claimMap.put(cat, new long[]{((Number) row[1]).longValue()});
            claimValueMap.put(cat, (BigDecimal) row[2]);
        }

        List<CategoryAnalysisDto> result = new ArrayList<>();
        for (Object[] row : policyRows) {
            String cat = (String) row[0];
            long policyCount = ((Number) row[1]).longValue();
            BigDecimal totalPremium = (BigDecimal) row[2];
            long claimCount = claimMap.containsKey(cat) ? claimMap.get(cat)[0] : 0L;
            BigDecimal claimValue = claimValueMap.getOrDefault(cat, BigDecimal.ZERO);
            result.add(new CategoryAnalysisDto(cat, policyCount, claimCount, totalPremium, claimValue));
        }
        return result;
    }

    public List<BudgetComparisonDto> getBudgetComparison() {
        List<Object[]> rows = policyRepo.aggregateByCategory();
        List<BudgetComparisonDto> result = new ArrayList<>();
        for (Object[] row : rows) {
            String cat = (String) row[0];
            BigDecimal budgeted = (BigDecimal) row[3];
            BigDecimal actual = (BigDecimal) row[4];
            result.add(new BudgetComparisonDto(cat, budgeted, actual));
        }
        return result;
    }

    public List<PolicyDto> searchPolicies(String term) {
        if (term == null || term.isBlank()) return List.of();
        return policyRepo.search(term.trim(), PageRequest.of(0, 10))
                .stream().map(PolicyDto::from).collect(Collectors.toList());
    }

    public List<PolicyDto> getFilteredPolicies(String term) {
        if (term == null || term.isBlank()) {
            return policyRepo.findAll().stream().map(PolicyDto::from).collect(Collectors.toList());
        }
        return policyRepo.search(term.trim(), PageRequest.of(0, 100))
                .stream().map(PolicyDto::from).collect(Collectors.toList());
    }

    public Page<TransactionDto> getTransactions(int page, int size, LocalDateTime start, LocalDateTime end, String search) {
        PageRequest pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "transactionDate"));
        String s = (search != null && !search.isBlank()) ? search.trim() : null;
        return txRepo.findFiltered(start, end, s, pageable).map(TransactionDto::from);
    }
}
