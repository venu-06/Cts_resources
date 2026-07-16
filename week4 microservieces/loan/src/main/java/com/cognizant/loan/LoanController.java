package com.cognizant.loan;

import java.math.BigDecimal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class LoanController {
    @GetMapping("/loans/{number}")
    public Loan getLoan(@PathVariable String number) {
        return new Loan(number, "car", new BigDecimal("400000"), new BigDecimal("3258"), 18);
    }

    public record Loan(String number, String type, BigDecimal loan, BigDecimal emi, int tenure) { }
}
