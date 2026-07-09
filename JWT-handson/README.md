# JWT-handson

Spring Boot 3 Maven project for creating an authentication service that returns a JWT.

## Run

```bash
mvn spring-boot:run
```

## Credentials

- Username: `user`
- Password: `pwd`

## Endpoint

```bash
curl -X POST http://localhost:8090/authenticate ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"user\",\"password\":\"pwd\"}"
```
