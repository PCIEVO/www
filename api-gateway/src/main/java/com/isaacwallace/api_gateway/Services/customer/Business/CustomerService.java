package com.isaacwallace.api_gateway.Services.customer.Business;

import com.isaacwallace.api_gateway.Services.customer.Presentation.Models.CustomerRequestModel;
import com.isaacwallace.api_gateway.Services.customer.Presentation.Models.CustomerResponseModel;

import java.util.List;

public interface CustomerService {
    public List<CustomerResponseModel> getAllCustomers();
    public CustomerResponseModel getCustomerById(String customerid);
    public CustomerResponseModel addCustomer(CustomerRequestModel customerRequestModel);
    public CustomerResponseModel updateCustomer(String customerid, CustomerRequestModel customerRequestModel);
    public void deleteCustomer(String customerid);
}
