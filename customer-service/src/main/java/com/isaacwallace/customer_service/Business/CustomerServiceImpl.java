package com.isaacwallace.customer_service.Business;

import com.isaacwallace.customer_service.DataAccess.Customer;
import com.isaacwallace.customer_service.DataAccess.CustomerIdentifier;
import com.isaacwallace.customer_service.DataAccess.CustomerRepository;
import com.isaacwallace.customer_service.DataAccess.PhoneType;
import com.isaacwallace.customer_service.Mapper.CustomerRequestMapper;
import com.isaacwallace.customer_service.Mapper.CustomerResponseMapper;
import com.isaacwallace.customer_service.Presentation.Models.CustomerRequestModel;
import com.isaacwallace.customer_service.Presentation.Models.CustomerResponseModel;
import com.isaacwallace.customer_service.Utils.Exceptions.DuplicateResourceException;
import com.isaacwallace.customer_service.Utils.Exceptions.InvalidInputException;
import com.isaacwallace.customer_service.Utils.Exceptions.NotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@Slf4j
public class CustomerServiceImpl implements CustomerService {
    private final CustomerRepository customerRepository;
    private final CustomerResponseMapper customerResponseMapper;
    private final CustomerRequestMapper customerRequestMapper;

    public CustomerServiceImpl(CustomerRepository customerRepository, CustomerResponseMapper customerResponseMapper, CustomerRequestMapper customerRequestMapper) {
        this.customerRepository = customerRepository;
        this.customerResponseMapper = customerResponseMapper;
        this.customerRequestMapper = customerRequestMapper;
    }

    private void validateCustomerRequestModel(CustomerRequestModel model) {
        if (model.getFirstName() == null || model.getFirstName().isBlank()) {
            throw new InvalidInputException("Invalid firstName: " + model.getFirstName());
        }
        if (model.getLastName() == null || model.getLastName().isBlank()) {
            throw new InvalidInputException("Invalid lastName: " + model.getLastName());
        }

        if (model.getEmail() == null || model.getEmail().isBlank()) {
            throw new InvalidInputException("Invalid email: " + model.getEmail());
        }

        if (model.getPhone() == null) {
            throw new InvalidInputException("Invalid phone: null");
        }
        if (model.getAddress() == null) {
            throw new InvalidInputException("Invalid address: null");
        }

        if (model.getAddress().getStreet() == null || model.getAddress().getStreet().isBlank()) {
            throw new InvalidInputException("Invalid street: " + model.getAddress().getStreet());
        }
        if (model.getAddress().getCity() == null || model.getAddress().getCity().isBlank()) {
            throw new InvalidInputException("Invalid city: " + model.getAddress().getCity());
        }
        if (model.getAddress().getProvince() == null || model.getAddress().getProvince().isBlank()) {
            throw new InvalidInputException("Invalid province: " + model.getAddress().getProvince());
        }
        if (model.getAddress().getPostal() == null || model.getAddress().getPostal().isBlank()) {
            throw new InvalidInputException("Invalid zip: " + model.getAddress().getPostal());
        }

        if (model.getPhone().getNumber() == null || model.getPhone().getNumber().isBlank()) {
            throw new InvalidInputException("Invalid phone number: " + model.getPhone().getNumber());
        }

        try {
            PhoneType.valueOf(model.getPhone().getType().toString());
        } catch (Exception e) {
            throw new InvalidInputException("Invalid phone type: " + model.getPhone().getType());
        }

        if (this.customerRepository.existsByFirstNameIgnoreCaseAndLastNameIgnoreCase(model.getFirstName(), model.getLastName())) {
            throw new DuplicateResourceException("Duplicate customer: " + model.getFirstName() + " " + model.getLastName());
        }

        if (this.customerRepository.existsByEmailIgnoreCase(model.getEmail())) {
            throw new DuplicateResourceException("Duplicate email: " + model.getEmail());
        }
    }

    private Customer getCustomerObjectById(String customerid) {
        try {
            UUID.fromString(customerid);
        } catch (IllegalArgumentException e) {
            throw new InvalidInputException("Invalid customerid: " + customerid);
        }

        Customer customer = this.customerRepository.findCustomerByCustomerIdentifier_Customerid(customerid);

        if (customer == null) {
            throw new NotFoundException("Unknown customerid: " + customerid);
        }

        return customer;
    }

    public List<CustomerResponseModel> getAllCustomers() {
        return this.customerResponseMapper.entityToResponseModelList(this.customerRepository.findAll());
    }

    public CustomerResponseModel getCustomerById(String customerid) {
        Customer customer = this.getCustomerObjectById(customerid);

        return this.customerResponseMapper.entityToResponseModel(customer);
    }

    public CustomerResponseModel addCustomer(CustomerRequestModel customerRequestModel) {
        Customer customer = this.customerRequestMapper.requestModelToEntity(customerRequestModel, new CustomerIdentifier());

        this.validateCustomerRequestModel(customerRequestModel);

        return this.customerResponseMapper.entityToResponseModel(this.customerRepository.save(customer));
    }

    public CustomerResponseModel updateCustomer(String customerid, CustomerRequestModel customerRequestModel) {
        Customer customer = this.getCustomerObjectById(customerid);

        this.validateCustomerRequestModel(customerRequestModel);

        this.customerRequestMapper.updateEntityFromRequest(customerRequestModel, customer);

        Customer updatedCustomer = this.customerRepository.save(customer);

        return this.customerResponseMapper.entityToResponseModel(updatedCustomer);
    }

    public void deleteCustomer(String customerid) {
        Customer customer = this.getCustomerObjectById(customerid);

        this.customerRepository.delete(customer);
    }
}
