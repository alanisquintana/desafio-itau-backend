package com.alanisquintana.desafio.itau.mappers;

import com.alanisquintana.desafio.itau.dtos.TransacaoRequestDto;
import com.alanisquintana.desafio.itau.entities.Transacao;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface TransacaoRequestMapper {
    TransacaoRequestDto toDto(Transacao entity);

    Transacao toEntity(TransacaoRequestDto dto);
}
