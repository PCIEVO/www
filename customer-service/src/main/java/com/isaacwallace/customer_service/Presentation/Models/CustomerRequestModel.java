package com.isaacwallace.customer_service.Presentation.Models;

import com.isaacwallace.customer_service.DataAccess.Address;
import com.isaacwallace.customer_service.DataAccess.Phone;
import lombok.*;

@Value
@Builder
@Getter
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class CustomerRequestModel {
    String firstName;
    String lastName;

    String email;

    Address address;
    Phone phone;
}
