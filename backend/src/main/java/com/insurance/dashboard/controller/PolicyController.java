package com.insurance.dashboard.controller;

import com.insurance.dashboard.dto.PolicyDto;
import com.insurance.dashboard.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/policies")
@CrossOrigin(origins = "http://localhost:5173")
public class PolicyController {

    private final DashboardService service;

    public PolicyController(DashboardService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<PolicyDto>> getPolicies(
            @RequestParam(required = false, defaultValue = "") String search) {
        return ResponseEntity.ok(service.getFilteredPolicies(search));
    }
}
