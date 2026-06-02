package com.insurance.dashboard.controller;

import com.insurance.dashboard.dto.*;
import com.insurance.dashboard.service.DashboardService;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final DashboardService service;

    public DashboardController(DashboardService service) {
        this.service = service;
    }

    @GetMapping("/summary")
    public ResponseEntity<PolicySummaryDto> getSummary() {
        return ResponseEntity.ok(service.getSummary());
    }

    @GetMapping("/categories")
    public ResponseEntity<List<CategoryAnalysisDto>> getCategories() {
        return ResponseEntity.ok(service.getCategoryAnalysis());
    }

    @GetMapping("/budget-comparison")
    public ResponseEntity<List<BudgetComparisonDto>> getBudgetComparison() {
        return ResponseEntity.ok(service.getBudgetComparison());
    }

    @GetMapping("/policies")
    public ResponseEntity<List<PolicyDto>> searchPolicies(@RequestParam(defaultValue = "") String search) {
        return ResponseEntity.ok(service.searchPolicies(search));
    }

    @GetMapping("/transactions")
    public ResponseEntity<Page<TransactionDto>> getTransactions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(required = false) String search) {
        LocalDateTime start = startDate != null ? startDate.atStartOfDay() : null;
        LocalDateTime end   = endDate   != null ? endDate.atTime(23, 59, 59) : null;
        return ResponseEntity.ok(service.getTransactions(page, size, start, end, search));
    }
}
