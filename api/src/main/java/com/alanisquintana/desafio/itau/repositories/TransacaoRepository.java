package com.alanisquintana.desafio.itau.repositories;

import com.alanisquintana.desafio.itau.entities.Transacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.OffsetDateTime;
import java.util.List;

@Repository
public interface TransacaoRepository extends JpaRepository<Transacao, Integer> {
    List<Transacao> findAllByDataHoraBetween(OffsetDateTime inicio, OffsetDateTime fim);
}
