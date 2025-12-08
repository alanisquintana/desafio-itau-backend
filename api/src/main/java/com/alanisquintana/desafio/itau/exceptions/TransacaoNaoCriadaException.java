package com.alanisquintana.desafio.itau.exceptions;

public class TransacaoNaoCriadaException extends RuntimeException{
    public TransacaoNaoCriadaException(String message) {
        super(message);
    }
}
