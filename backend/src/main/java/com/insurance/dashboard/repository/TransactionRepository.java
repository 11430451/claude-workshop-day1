package com.insurance.dashboard.repository;

import com.insurance.dashboard.model.Transaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    @Query(value = "SELECT t FROM Transaction t JOIN FETCH t.policy " +
                   "WHERE (:start IS NULL OR t.transactionDate >= :start) " +
                   "AND (:end IS NULL OR t.transactionDate <= :end)",
           countQuery = "SELECT COUNT(t) FROM Transaction t " +
                   "WHERE (:start IS NULL OR t.transactionDate >= :start) " +
                   "AND (:end IS NULL OR t.transactionDate <= :end)")
    Page<Transaction> findFiltered(
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end,
            Pageable pageable);

    @Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t WHERE t.type = 'PREMIUM' AND t.status = 'COMPLETED'")
    BigDecimal sumCompletedPremiums();
}
