package com.alanisquintana.desafio.itau.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.OffsetDateTime;

@Data
@AllArgsConstructor @NoArgsConstructor
public class TransacaoResponseDto {
    private Integer id;
    private Double valor;
    private OffsetDateTime dataHora;
}
