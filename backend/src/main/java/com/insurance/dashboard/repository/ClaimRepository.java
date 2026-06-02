package com.insurance.dashboard.repository;

import com.insurance.dashboard.model.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {

    long countByStatus(String status);

    @Query("SELECT p.category, COUNT(c), SUM(c.claimAmount) " +
           "FROM Claim c JOIN c.policy p GROUP BY p.category ORDER BY p.category")
    List<Object[]> aggregateByPolicyCategory();
}
