package com.alanisquintana.desafio.itau.services;

import com.alanisquintana.desafio.itau.dtos.*;
import com.alanisquintana.desafio.itau.entities.Transacao;
import com.alanisquintana.desafio.itau.exceptions.*;
import com.alanisquintana.desafio.itau.mappers.TransacaoRequestMapper;
import com.alanisquintana.desafio.itau.mappers.TransacaoResponseMapper;
import com.alanisquintana.desafio.itau.repositories.TransacaoRepository;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.DoubleSummaryStatistics;
import java.util.List;

import static com.alanisquintana.desafio.itau.utils.DoubleUtil.roundDecimalPlaces;

@Service
@Slf4j
public class TransacaoService {
    private final TransacaoRepository repository;
    private final TransacaoRequestMapper requestMapper;
    private final TransacaoResponseMapper responseMapper;

    public TransacaoService(TransacaoRepository transacaoRepository, TransacaoRequestMapper transacaoRequestMapper, TransacaoResponseMapper transacaoResponseMapper) {
        this.repository = transacaoRepository;
        this.requestMapper = transacaoRequestMapper;
        this.responseMapper = transacaoResponseMapper;
    }

    public TransacaoResponseDto criarTransacao(TransacaoRequestDto dto) {
        try {
            Transacao transacao = requestMapper.toEntity(dto);

            Transacao transacaoSalva = repository.save(transacao);

            return responseMapper.toDto(transacaoSalva);
        }
        catch (Exception ex) {
            log.error("Erro ao criar transação: {}", ex.getMessage(), ex);
            throw new TransacaoNaoCriadaException("Não foi possível criar a transação.");
        }
    }

    public List<TransacaoResponseDto> ListarTransacoes()
    {
        try {
            List<Transacao> transacoes = repository.findAll();

            if (transacoes.isEmpty()) {
                throw new TransacoesNaoEncontradasException("Nenhuma transação encontrada.");
            }

            List<TransacaoResponseDto> transacoesResponse = transacoes.stream()
                .map(transacao -> new TransacaoResponseDto(
                    transacao.getId(),
                    transacao.getValor(),
                    transacao.getDataHora()
                ))
                .toList();

            return transacoesResponse;
        }
        catch (TransacoesNaoEncontradasException ex) {
            throw ex;
        }
        catch (Exception ex) {
            log.error("Erro ao obter transações: {}", ex.getMessage(), ex);
            throw new TransacoesNaoEncontradasException("Não foi possível obter transações.");
        }
    }

    public EstatisticasTransacoesResponseDto obterEstatisticasTransacoesRecentes(@Valid EstatisticasTransacoesRequestDto dto) {
        try {
            OffsetDateTime agora = OffsetDateTime.now();
            OffsetDateTime umMinutoAntes = agora.minusSeconds(dto.getMargemTempo());

            List<Transacao> transacoes = repository.findAllByDataHoraBetween(umMinutoAntes, agora);

            DoubleSummaryStatistics stats = transacoes.stream()
                .mapToDouble(Transacao::getValor)
                .filter(Double::isFinite)
                .summaryStatistics();

            return EstatisticasTransacoesResponseDto.builder()
                .count(stats.getCount())
                .sum(roundDecimalPlaces(stats.getSum()))
                .avg(roundDecimalPlaces(stats.getAverage()))
                .min(stats.getMin())
                .max(stats.getMax())
                .build();
        }
        catch (Exception ex) {
            log.error("Erro ao obter estatísticas de transações: {}", ex.getMessage(), ex);
            throw new EstatisticasTransacoesException("Não foi possível obter as estatísticas das transações recentes.");
        }
    }

    public void deletarTransacao(DeletarTransacaoRequestDto dto) {
        try {
            if (!repository.existsById(dto.getId())) {
                throw new TransacaoNaoEncontradaException("Transação com ID " + dto.getId() + " não encontrada.");
            }

            repository.deleteById(dto.getId());
        }
        catch (Exception ex) {
            log.error("Erro ao deletar transação: {}", ex.getMessage(), ex);
            throw new TransacaoNaoDeletadaException("Não foi possível deletar a transação.");
        }
    }
}
