package com.isaacwallace.customer_service.DataAccess;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer,Integer> {
    Customer findCustomerByCustomerIdentifier_Customerid(String customerid);

    boolean existsByFirstNameIgnoreCaseAndLastNameIgnoreCase(String firstName, String lastName);
    boolean existsByEmailIgnoreCase(String email);
}
