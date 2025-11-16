CREATE TABLE IF NOT EXISTS vendas (
    id SERIAL PRIMARY KEY,
    categoria VARCHAR(50) NOT NULL,
    valor NUMERIC(10,2) NOT NULL,
    data_venda DATE NOT NULL DEFAULT CURRENT_DATE
);

INSERT INTO vendas (categoria, valor, data_venda) VALUES
('Eletrônicos', 1200.50, '2025-11-01'),
('Eletrônicos', 800.00,  '2025-11-02'),
('Eletrônicos', 450.30,  '2025-11-03'),
('Roupas',      150.00,  '2025-11-01'),
('Roupas',      220.90,  '2025-11-02'),
('Roupas',      99.99,   '2025-11-03'),
('Mercado',     75.50,   '2025-11-01'),
('Mercado',     300.00,  '2025-11-02'),
('Mercado',     50.00,   '2025-11-03'),
('Livros',      60.00,   '2025-11-01'),
('Livros',      45.00,   '2025-11-02'),
('Livros',      89.90,   '2025-11-03'),
('Games',       350.00,  '2025-11-01'),
('Games',       250.00,  '2025-11-02'),
('Games',       199.99,  '2025-11-03'),
('Cosméticos',  80.00,   '2025-11-01'),
('Cosméticos',  120.00,  '2025-11-02'),
('Cosméticos',  60.00,   '2025-11-03'),
('Outros',      500.00,  '2025-11-01'),
('Outros',      300.00,  '2025-11-02');
