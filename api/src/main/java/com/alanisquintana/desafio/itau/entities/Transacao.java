package com.alanisquintana.desafio.itau.entities;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.OffsetDateTime;

@Data
@Entity @Table(name = "transacoes")
@AllArgsConstructor @NoArgsConstructor
public class Transacao {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private Double valor;

    @Column(nullable = false, name = "data_hora")
    private OffsetDateTime dataHora;
}
