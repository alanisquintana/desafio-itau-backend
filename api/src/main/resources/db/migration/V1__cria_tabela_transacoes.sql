CREATE TABLE transacoes (
    id SERIAL PRIMARY KEY,
    valor DECIMAL(15, 2) NOT NULL,
    data_hora TIMESTAMPTZ NOT NULL
);
