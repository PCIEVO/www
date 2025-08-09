package com.isaacwallace.customer_service.Business;

import com.isaacwallace.customer_service.Presentation.Models.CustomerRequestModel;
import com.isaacwallace.customer_service.Presentation.Models.CustomerResponseModel;

import java.util.List;

public interface CustomerService {
    public List<CustomerResponseModel> getAllCustomers();
    public  CustomerResponseModel getCustomerById(String customerid);
    public CustomerResponseModel addCustomer(CustomerRequestModel customerRequestModel);
    public CustomerResponseModel updateCustomer(String customerid, CustomerRequestModel customerRequestModel);
    public void deleteCustomer(String customerid);
}
