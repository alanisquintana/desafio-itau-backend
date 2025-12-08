package com.alanisquintana.desafio.itau.dtos;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor @NoArgsConstructor
public class EstatisticasTransacoesRequestDto {
    @Schema(description = "Margem de tempo para buscar transações (default 60 segundos)")
    private int margemTempo = 60;
}
