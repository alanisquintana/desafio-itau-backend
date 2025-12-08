package com.alanisquintana.desafio.itau.mappers;

import com.alanisquintana.desafio.itau.dtos.TransacaoResponseDto;
import com.alanisquintana.desafio.itau.entities.Transacao;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface TransacaoResponseMapper {
    TransacaoResponseDto toDto(Transacao entity);

    Transacao toEntity(TransacaoResponseDto dto);
}
