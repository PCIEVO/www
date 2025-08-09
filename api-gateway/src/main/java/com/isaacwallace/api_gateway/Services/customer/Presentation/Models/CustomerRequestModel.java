package com.isaacwallace.api_gateway.Services.customer.Presentation.Models;

import com.isaacwallace.api_gateway.Services.customer.DataAccess.Address;
import com.isaacwallace.api_gateway.Services.customer.DataAccess.Phone;
import lombok.*;
import org.springframework.hateoas.RepresentationModel;

@Value
@Builder
@Getter
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class CustomerRequestModel extends RepresentationModel<CustomerRequestModel> {
    String firstName;
    String lastName;

    String email;

    Address address;
    Phone phone;
}
