package com.alanisquintana.desafio.itau.exceptions;

public class TransacaoNaoDeletadaException extends RuntimeException {
    public TransacaoNaoDeletadaException(String message) {
        super(message);
    }
}
