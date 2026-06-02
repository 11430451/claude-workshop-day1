package com.insurance.dashboard.repository;

import com.insurance.dashboard.model.Policy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PolicyRepository extends JpaRepository<Policy, Long> {

    long countByStatus(String status);

    @Query("SELECT p.category, COUNT(p), SUM(p.premiumAmount), SUM(p.budgetedAmount), SUM(p.actualAmount) " +
           "FROM Policy p GROUP BY p.category ORDER BY p.category")
    List<Object[]> aggregateByCategory();
}
