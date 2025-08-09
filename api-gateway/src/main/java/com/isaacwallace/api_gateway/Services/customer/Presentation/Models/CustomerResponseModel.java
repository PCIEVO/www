package com.isaacwallace.api_gateway.Services.customer.Presentation.Models;

import com.isaacwallace.api_gateway.Services.customer.DataAccess.Address;
import com.isaacwallace.api_gateway.Services.customer.DataAccess.Phone;
import lombok.Builder;
import lombok.Data;
import org.springframework.hateoas.RepresentationModel;

@Data
@Builder
public class CustomerResponseModel extends RepresentationModel<CustomerResponseModel> {
    private String customerid;

    private String firstName;
    private String lastName;
    private String email;

    private Address address;
    private Phone phone;
}
