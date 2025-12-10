package com.alanisquintana.desafio.itau;

import com.alanisquintana.desafio.itau.dtos.*;
import com.alanisquintana.desafio.itau.entities.Transacao;
import com.alanisquintana.desafio.itau.exceptions.TransacoesNaoEncontradasException;
import com.alanisquintana.desafio.itau.mappers.TransacaoRequestMapper;
import com.alanisquintana.desafio.itau.mappers.TransacaoResponseMapper;
import com.alanisquintana.desafio.itau.repositories.TransacaoRepository;
import com.alanisquintana.desafio.itau.services.TransacaoService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class TransacaoServiceTest {

    private TransacaoRepository repository;
    private TransacaoRequestMapper requestMapper;
    private TransacaoResponseMapper responseMapper;
    private TransacaoService service;

    @BeforeEach
    void setUp() {
        repository = mock(TransacaoRepository.class);
        requestMapper = mock(TransacaoRequestMapper.class);
        responseMapper = mock(TransacaoResponseMapper.class);
        service = new TransacaoService(repository, requestMapper, responseMapper);
    }

    @Test
    void criarTransacao_deveRetornarDtoCorreto() {
        TransacaoRequestDto requestDto = new TransacaoRequestDto();
        Transacao transacao = new Transacao();
        Transacao transacaoSalva = new Transacao();
        TransacaoResponseDto responseDto = new TransacaoResponseDto();

        when(requestMapper.toEntity(requestDto)).thenReturn(transacao);
        when(repository.save(transacao)).thenReturn(transacaoSalva);
        when(responseMapper.toDto(transacaoSalva)).thenReturn(responseDto);

        TransacaoResponseDto resultado = service.criarTransacao(requestDto);

        assertEquals(responseDto, resultado);
        verify(repository).save(transacao);
        verify(responseMapper).toDto(transacaoSalva);
    }

    @Test
    void listarTransacoes_deveRetornarListaDeDtos() {
        Transacao t1 = new Transacao();
        t1.setId(1);
        t1.setValor(100.0);
        t1.setDataHora(OffsetDateTime.of(2025, 10, 22, 10, 0, 0, 0, ZoneOffset.UTC));

        Transacao t2 = new Transacao();
        t2.setId(2);
        t2.setValor(200.0);
        t2.setDataHora(OffsetDateTime.of(2025, 10, 22, 12, 0, 0, 0, ZoneOffset.UTC));

        List<Transacao> transacoes = Arrays.asList(t1, t2);

        when(repository.findAll()).thenReturn(transacoes);

        List<TransacaoResponseDto> resultado = service.ListarTransacoes();

        assertNotNull(resultado);
        assertEquals(2, resultado.size());
        assertEquals(1, resultado.getFirst().getId());
        assertEquals(100.0, resultado.getFirst().getValor());
        assertEquals(OffsetDateTime.of(2025, 10, 22, 10, 0, 0, 0, ZoneOffset.UTC), resultado.getFirst().getDataHora());

        verify(repository, times(1)).findAll();
    }

    @Test
    void listarTransacoes_quandoNaoExistemTransacoes_deveLancarExcecao() {
        when(repository.findAll()).thenReturn(Collections.emptyList());
        assertThrows(TransacoesNaoEncontradasException.class, () -> service.ListarTransacoes());

        verify(repository, times(1)).findAll();
    }

    @Test
    void obterEstatisticasTransacoesRecentes_semTransacoes_deveRetornarZeros() {
        EstatisticasTransacoesRequestDto requestDto = new EstatisticasTransacoesRequestDto();

        when(repository.findAllByDataHoraBetween(any(), any())).thenReturn(Collections.emptyList());

        EstatisticasTransacoesResponseDto stats = service.obterEstatisticasTransacoesRecentes(requestDto);

        assertEquals(0, stats.getCount());
        assertEquals(0.0, stats.getSum());
        assertTrue(Double.isNaN(stats.getAvg()) || stats.getAvg() == 0.0);
        assertEquals(stats.getMin(), Double.POSITIVE_INFINITY);
        assertTrue(stats.getMax() == Double.NEGATIVE_INFINITY);
    }

    @Test
    void obterEstatisticasTransacoesRecentes_comTransacoes_deveCalcularEstatisticas() {
        EstatisticasTransacoesRequestDto requestDto = new EstatisticasTransacoesRequestDto();

        Transacao t1 = new Transacao();
        t1.setValor(10.0);
        Transacao t2 = new Transacao();
        t2.setValor(20.0);
        Transacao t3 = new Transacao();
        t3.setValor(30.0);

        List<Transacao> transacoes = Arrays.asList(t1, t2, t3);
        when(repository.findAllByDataHoraBetween(any(), any())).thenReturn(transacoes);

        EstatisticasTransacoesResponseDto stats = service.obterEstatisticasTransacoesRecentes(requestDto);

        assertEquals(3, stats.getCount());
        assertEquals(60.0, stats.getSum());
        assertEquals(20.0, stats.getAvg());
        assertEquals(10.0, stats.getMin());
        assertEquals(30.0, stats.getMax());
    }

    @Test
    void obterEstatisticasTransacoesRecentes_comValorInfinito_deveIgnorarNaEstatistica() {
        EstatisticasTransacoesRequestDto requestDto = new EstatisticasTransacoesRequestDto();

        Transacao t1 = new Transacao();
        t1.setValor(Double.POSITIVE_INFINITY);
        Transacao t2 = new Transacao();
        t2.setValor(10.0);

        when(repository.findAllByDataHoraBetween(any(), any())).thenReturn(Arrays.asList(t1, t2));

        EstatisticasTransacoesResponseDto stats = service.obterEstatisticasTransacoesRecentes(requestDto);

        assertEquals(1, stats.getCount());
        assertEquals(10.0, stats.getSum());
        assertEquals(10.0, stats.getAvg());
        assertEquals(10.0, stats.getMin());
        assertEquals(10.0, stats.getMax());
    }

    @Test
    void deletarTransacao_deveChamarRepository() {
        DeletarTransacaoRequestDto dto = new DeletarTransacaoRequestDto();
        dto.setId(1);

        when(repository.existsById(1)).thenReturn(true);

        service.deletarTransacao(dto);

        verify(repository).deleteById(1);
    }
}
