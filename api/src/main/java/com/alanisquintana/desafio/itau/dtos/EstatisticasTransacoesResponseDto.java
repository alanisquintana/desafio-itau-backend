package com.alanisquintana.desafio.itau.dtos;

import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor @NoArgsConstructor
public class EstatisticasTransacoesResponseDto {
    @Schema(description = "Total de transações encontradas dentro dos critérios")
    private long count;

    @Schema(description = "Soma do valor das transações encontradas")
    private Double sum;

    @Schema(description = "Média dos valores das transações encontradas")
    private Double avg;

    @Schema(description = "Menor valor de transação encontrado")
    private Double min;

    @Schema(description = "Maior valor de transação encontrado")
    private Double max;
}
