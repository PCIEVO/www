package com.isaacwallace.api_gateway.Clients;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.isaacwallace.api_gateway.Services.customer.Presentation.Models.CustomerRequestModel;
import com.isaacwallace.api_gateway.Services.customer.Presentation.Models.CustomerResponseModel;
import com.isaacwallace.api_gateway.Utils.Exceptions.DuplicateResourceException;
import com.isaacwallace.api_gateway.Utils.Exceptions.InvalidInputException;
import com.isaacwallace.api_gateway.Utils.Exceptions.NotFoundException;
import com.isaacwallace.api_gateway.Utils.HttpErrorInfo;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.List;

@Slf4j
@Component
public class CustomerServiceClient {
    private final RestTemplate restTemplate;
    private final ObjectMapper mapper;

    private String SERVICE_BASE_URL;

    public CustomerServiceClient(RestTemplate restTemplate, ObjectMapper mapper, @Value("${app.customer-service.host}") String SERVICE_HOST, @Value("${app.customer-service.port}") String SERVICE_PORT) {
        this.restTemplate = restTemplate;
        this.mapper = mapper;

        this.SERVICE_BASE_URL = "http://" + SERVICE_HOST + ":" + SERVICE_PORT + "/api/v1/customers";
    }

    public List<CustomerResponseModel> getAllCustomers() {
        try {
            log.debug("customer-service URL is {}", SERVICE_BASE_URL);

            ResponseEntity<List<CustomerResponseModel>> response = restTemplate.exchange(SERVICE_BASE_URL, HttpMethod.GET, null, new ParameterizedTypeReference<List<CustomerResponseModel>>() {});

            return response.getBody();
        } catch (HttpClientErrorException ex) {
            log.debug(ex.toString());
            throw handleHttpClientException(ex);
        }
    }

    public CustomerResponseModel getCustomerById(String customerid) {
        try {
            log.debug("customer-service URL is {}", SERVICE_BASE_URL + "/" + customerid);

            return this.restTemplate.getForObject(SERVICE_BASE_URL + "/" + customerid, CustomerResponseModel.class);
        } catch (HttpClientErrorException ex) {
            throw handleHttpClientException(ex);
        }
    }

    public CustomerResponseModel addCustomer(CustomerRequestModel customerRequestModel) {
        try {
            log.debug("customer-service URL is {}", SERVICE_BASE_URL);

            return this.restTemplate.postForObject(SERVICE_BASE_URL, customerRequestModel, CustomerResponseModel.class);
        } catch (HttpClientErrorException ex) {
            throw handleHttpClientException(ex);
        }
    }

    public CustomerResponseModel updateCustomer(String customerid, CustomerRequestModel customerRequestModel) {
        try {
            log.debug("customer-service URL is {}", SERVICE_BASE_URL + "/" + customerid);

            this.restTemplate.put(SERVICE_BASE_URL + "/" + customerid, customerRequestModel);

            return this.getCustomerById(customerid);
        } catch (HttpClientErrorException ex) {
            throw handleHttpClientException(ex);
        }
    }

    public void deleteCustomer(String customerid) {
        try {
            log.debug("customer-service URL is {}", SERVICE_BASE_URL + "/" + customerid);

            this.restTemplate.delete(SERVICE_BASE_URL + "/" + customerid);
        } catch (HttpClientErrorException ex) {
            throw handleHttpClientException(ex);
        }
    }

    public String getErrorMessage(HttpClientErrorException ex) {
        try {
            return this.mapper.readValue(ex.getResponseBodyAsString(), HttpErrorInfo.class).getMessage();
        } catch (IOException ioex) {
            return ioex.getMessage();
        }
    }

    private RuntimeException handleHttpClientException(HttpClientErrorException ex) {
        if (ex.getStatusCode() == HttpStatus.NOT_FOUND)
            return new NotFoundException(getErrorMessage(ex));

        if (ex.getStatusCode() == HttpStatus.UNPROCESSABLE_ENTITY)
            return new InvalidInputException(getErrorMessage(ex));

        if (ex.getStatusCode() == HttpStatus.CONFLICT)
            return new DuplicateResourceException(getErrorMessage(ex));

        log.warn("Got an unexpected HTTP error: {}, will rethrow it", ex.getStatusCode());
        log.warn("Error body: {}", ex.getResponseBodyAsString());

        return ex;
    }
}
