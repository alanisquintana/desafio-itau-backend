package com.alanisquintana.desafio.itau.controllers;

import com.alanisquintana.desafio.itau.dtos.*;
import com.alanisquintana.desafio.itau.services.TransacaoService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transacao")
public class TransacaoController {
    private final TransacaoService transacaoService;

    public TransacaoController(TransacaoService transacaoService) {
        this.transacaoService = transacaoService;
    }

    @PostMapping
    @Operation(summary = "Cria uma nova transação")
    public ResponseEntity<TransacaoResponseDto> criarTransacao(@Valid @RequestBody TransacaoRequestDto transacao) {
        TransacaoResponseDto response = transacaoService.criarTransacao(transacao);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    @Operation(summary = "Lista todas as transações")
    public ResponseEntity<List<TransacaoResponseDto>> ListarTransacoes() {
        List<TransacaoResponseDto> transacoes = transacaoService.ListarTransacoes();

        return transacoes.isEmpty() ? ResponseEntity.noContent().build() : ResponseEntity.ok(transacoes);
    }

    @GetMapping("/estatistica")
    @Operation(summary = "Retorna estatísticas das transações que aconteceram entre determinada margem de tempo")
    public ResponseEntity<EstatisticasTransacoesResponseDto> obterEstatisticasTransacoesRecentes(@ModelAttribute EstatisticasTransacoesRequestDto margemTempo) {
        EstatisticasTransacoesResponseDto response = transacaoService.obterEstatisticasTransacoesRecentes(margemTempo);

        return ResponseEntity.ok(response);
    }

    @DeleteMapping
    @Operation(summary = "Deleta uma transação por ID")
    public void deletarTransacao(@Valid @RequestBody DeletarTransacaoRequestDto idTransacao) {
        transacaoService.deletarTransacao(idTransacao);
    }
}
