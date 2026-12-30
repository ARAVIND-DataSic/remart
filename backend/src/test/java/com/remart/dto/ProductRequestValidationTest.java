package com.remart.dto;

import com.remart.entity.ProductCondition;
import jakarta.validation.Validation;
import org.junit.jupiter.api.Test;
import java.math.BigDecimal;
import static org.junit.jupiter.api.Assertions.assertFalse;

class ProductRequestValidationTest {
    @Test
    void rejectsZeroPriceAndNegativeUsage() {
        var validator = Validation.buildDefaultValidatorFactory().getValidator();
        var request = new ProductRequest("Item", "Description", BigDecimal.ZERO,
                -1, 1L, "City", ProductCondition.GOOD);
        assertFalse(validator.validate(request).isEmpty());
    }
}
