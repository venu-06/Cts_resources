# Spring Boot 3 Microservices with Eureka and API Gateway

This project contains four standalone Maven applications:

| Application | Port | Purpose |
|---|---:|---|
| `eureka-discovery-server` | 8761 | Eureka registry |
| `account` | 8080 | `GET /accounts/{number}` |
| `loan` | 8081 | `GET /loans/{number}` |
| `api-gateway` | 9090 | Service discovery routing and request logging |

## Run order

1. In `eureka-discovery-server`, run `mvn spring-boot:run`.
2. Open `http://localhost:8761` and confirm Eureka is running.
3. Run `account`, `loan`, then `api-gateway` with `mvn spring-boot:run`.
4. Refresh the Eureka dashboard. `ACCOUNT-SERVICE`, `LOAN-SERVICE`, and `API-GATEWAY` should be registered.

## Test endpoints

```text
http://localhost:8080/accounts/00987987973432
http://localhost:8081/loans/H00987987972342
http://localhost:9090/account-service/accounts/00987987973432
http://localhost:9090/loan-service/loans/H00987987972342
```

Every gateway request is logged by `RequestLogFilter`.
