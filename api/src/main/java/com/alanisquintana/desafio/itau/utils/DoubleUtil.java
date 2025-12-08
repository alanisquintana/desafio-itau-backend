package com.alanisquintana.desafio.itau.utils;

import java.math.BigDecimal;
import java.math.RoundingMode;

public class DoubleUtil {
    public static double roundDecimalPlaces(double value) {
        return BigDecimal.valueOf(value)
            .setScale(2, RoundingMode.HALF_UP)
            .doubleValue();
    }
}
