package com.alanisquintana.desafio.itau.dtos;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.OffsetDateTime;

@Data
@AllArgsConstructor @NoArgsConstructor
public class TransacaoRequestDto {
    @NotNull
    @Positive(message = "O valor precisa ser positivo, com até duas casas decimais")
    @Schema(description = "O valor da transação deve ser positivo, com até duas casas decimais")
    private Double valor;

    @NotNull
    @PastOrPresent(message = "A transação não pode ter ocorrido em uma data futura")
    @Schema(description = "Data e hora da transação não podem ser futuras")
    private OffsetDateTime dataHora;
}
