package com.demo.Resource_service.Dto;

import com.demo.Resource_service.Entity.ResourceType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class ResourceRequest {

    @NotBlank(message = "Name is required")
    @Size(max = 120, message = "Name must be at most 120 characters")
    @Schema(example = "Board Room")
    private String name;

    @NotNull(message = "Type is required")
    @Schema(example = "MEETING_ROOM")
    private ResourceType type;

    @NotBlank(message = "Location is required")
    @Size(max = 200, message = "Location must be at most 200 characters")
    @Schema(example = "Floor 3")
    private String location;

    @NotNull(message = "Capacity is required")
    @Min(value = 1, message = "Capacity must be at least 1")
    @Schema(example = "10")
    private Integer capacity;

    @Size(max = 1000, message = "Description must be at most 1000 characters")
    @Schema(example = "Large room")
    private String description;

    @Size(max = 1000, message = "Image URL must be at most 1000 characters")
    @Schema(example = "https://images.unsplash.com/photo-1497366811353-6870744d04b2")
    private String imageUrl;

    @NotNull(message = "Hourly rate is required")
    @DecimalMin(value = "0.00", message = "Hourly rate must be at least 0")
    @Digits(integer = 8, fraction = 2, message = "Hourly rate must have at most 8 integer digits and 2 decimal digits")
    @Schema(example = "25.00")
    private BigDecimal hourlyRate;

    private Boolean active;
}
