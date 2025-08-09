package com.isaacwallace.customer_service.Presentation;

import com.isaacwallace.customer_service.Business.CustomerService;
import com.isaacwallace.customer_service.Presentation.Models.CustomerRequestModel;
import com.isaacwallace.customer_service.Presentation.Models.CustomerResponseModel;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/v1/customers")
public class CustomerController {
    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @GetMapping(produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<List<CustomerResponseModel>> getAllMembers() {
        return ResponseEntity.status(HttpStatus.OK).body(this.customerService.getAllCustomers());
    }

    @GetMapping(value = "{customerid}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CustomerResponseModel> getMemberById(@PathVariable String customerid) {
        return ResponseEntity.status(HttpStatus.OK).body(this.customerService.getCustomerById(customerid));
    }

    @PostMapping(produces = MediaType.APPLICATION_JSON_VALUE, consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CustomerResponseModel> addMember(@RequestBody CustomerRequestModel customerRequestModel) {
        return ResponseEntity.status(HttpStatus.CREATED).body(this.customerService.addCustomer(customerRequestModel));
    }

    @PutMapping(value = "{customerid}", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CustomerResponseModel> EditCustomer(@PathVariable String customerid, @RequestBody CustomerRequestModel customerRequestModel) {
        return ResponseEntity.status(HttpStatus.OK).body(this.customerService.updateCustomer(customerid, customerRequestModel));
    }

    @DeleteMapping(value = "{customerid}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<CustomerResponseModel> DeleteCustomer(@PathVariable String customerid) {
        this.customerService.deleteCustomer(customerid);

        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
