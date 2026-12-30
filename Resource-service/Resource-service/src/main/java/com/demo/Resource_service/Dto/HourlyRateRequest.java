package com.demo.Resource_service.Dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class HourlyRateRequest {

    @NotNull(message = "Hourly rate is required")
    @DecimalMin(value = "0.00", message = "Hourly rate must be at least 0")
    @Digits(integer = 8, fraction = 2, message = "Hourly rate must have at most 8 integer digits and 2 decimal digits")
    @Schema(example = "25.00")
    private BigDecimal hourlyRate;
}
