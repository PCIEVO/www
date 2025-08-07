package com.isaacwallace.customer_service.Mapper;

import com.isaacwallace.customer_service.DataAccess.Customer;
import com.isaacwallace.customer_service.DataAccess.CustomerIdentifier;
import com.isaacwallace.customer_service.Presentation.Models.CustomerRequestModel;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface CustomerRequestMapper {
    @Mapping(target = "id", ignore = true)
    Customer requestModelToEntity(CustomerRequestModel customerRequestModel, CustomerIdentifier customerIdentifier);

    @Mapping(target = "id", ignore = true)
    void updateEntityFromRequest(CustomerRequestModel customerRequestModel, @MappingTarget Customer customer);
}
