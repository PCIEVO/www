package com.isaacwallace.api_gateway.Services.customer.Presentation;

import com.isaacwallace.api_gateway.Services.customer.Business.CustomerService;
import com.isaacwallace.api_gateway.Services.customer.Presentation.Models.CustomerRequestModel;
import com.isaacwallace.api_gateway.Services.customer.Presentation.Models.CustomerResponseModel;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Slf4j
@RequestMapping("api/v1/customers")
public class CustomerController {
    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<CustomerResponseModel>> getAllCustomers() {
        return ResponseEntity.status(HttpStatus.OK).body(this.customerService.getAllCustomers());
    }

    @GetMapping(value = "{customerid}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CustomerResponseModel> getCustomerById(@PathVariable String customerid) {
        return ResponseEntity.status(HttpStatus.OK).body(this.customerService.getCustomerById(customerid));
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CustomerResponseModel> addCustomer(@RequestBody CustomerRequestModel customerRequestModel) {
        return ResponseEntity.status(HttpStatus.CREATED).body(this.customerService.addCustomer(customerRequestModel));
    }

    @PutMapping(value = "{customerid}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CustomerResponseModel> updateCustomer(@PathVariable String customerid, @RequestBody CustomerRequestModel customerRequestModel) {
        return ResponseEntity.status(HttpStatus.OK).body(this.customerService.updateCustomer(customerid, customerRequestModel));
    }

    @DeleteMapping(value = "{customerid}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CustomerResponseModel> deleteCustomer(@PathVariable String customerid) {
        this.customerService.deleteCustomer(customerid);

        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
