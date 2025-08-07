package com.isaacwallace.customer_service.Mapper;

import com.isaacwallace.customer_service.DataAccess.Customer;
import com.isaacwallace.customer_service.Presentation.Models.CustomerResponseModel;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CustomerResponseMapper {
    @Mapping(expression = "java(customer.getCustomerIdentifier().getCustomerid())", target = "customerid")
    CustomerResponseModel entityToResponseModel(Customer customer);
    List<CustomerResponseModel> entityToResponseModelList(List<Customer> members);
}
