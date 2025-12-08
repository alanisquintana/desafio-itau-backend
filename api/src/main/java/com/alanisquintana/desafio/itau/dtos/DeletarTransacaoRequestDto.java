package com.alanisquintana.desafio.itau.dtos;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor @NoArgsConstructor
public class DeletarTransacaoRequestDto {
    @NotNull
    private Integer id;
}
