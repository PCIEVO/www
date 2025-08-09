package com.isaacwallace.api_gateway.Services.customer.Business;

import com.isaacwallace.api_gateway.Clients.CustomerServiceClient;
import com.isaacwallace.api_gateway.Services.customer.Presentation.CustomerController;
import com.isaacwallace.api_gateway.Services.customer.Presentation.Models.CustomerRequestModel;
import com.isaacwallace.api_gateway.Services.customer.Presentation.Models.CustomerResponseModel;
import org.springframework.hateoas.Link;
import org.springframework.stereotype.Service;

import java.util.List;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.linkTo;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.methodOn;

@Service
public class CustomerServiceImpl implements CustomerService {
    private final CustomerServiceClient customerServiceClient;

    public CustomerServiceImpl(CustomerServiceClient customerServiceClient) {
        this.customerServiceClient = customerServiceClient;
    }

    public List<CustomerResponseModel> getAllCustomers() {
        return this.customerServiceClient.getAllCustomers().stream().map(this::addLinks).toList();
    }

    public CustomerResponseModel getCustomerById(String customerid) {
        return this.addLinks(this.customerServiceClient.getCustomerById(customerid));
    }

    public CustomerResponseModel addCustomer(CustomerRequestModel customerRequestModel) {
        return this.addLinks(this.customerServiceClient.addCustomer(customerRequestModel));
    }

    public CustomerResponseModel updateCustomer(String customerid, CustomerRequestModel customerRequestModel) {
        return this.addLinks(this.customerServiceClient.updateCustomer(customerid, customerRequestModel));
    }

    public void deleteCustomer(String customerid) {
        this.customerServiceClient.deleteCustomer(customerid);
    }

    private CustomerResponseModel addLinks(CustomerResponseModel customerResponseModel) {
        Link selfLink = linkTo(methodOn(CustomerController.class)
                .getCustomerById(customerResponseModel.getCustomerid()))
                .withSelfRel();
        customerResponseModel.add(selfLink);

        Link allLink = linkTo(methodOn(CustomerController.class)
                .getAllCustomers())
                .withRel("customers");
        customerResponseModel.add(allLink);

        return customerResponseModel;
    }
}
