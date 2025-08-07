package com.isaacwallace.customer_service.Presentation.Models;

import com.isaacwallace.customer_service.DataAccess.Address;
import com.isaacwallace.customer_service.DataAccess.Phone;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CustomerResponseModel {
    private String customerid;

    private String firstName;
    private String lastName;
    private String email;

    private Address address;
    private Phone phone;
}
