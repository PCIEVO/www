package com.isaacwallace.api_gateway.Utils.Exceptions;

public class NotFoundException extends RuntimeException {
    public NotFoundException(String msg){
        super(msg);
    }
}
