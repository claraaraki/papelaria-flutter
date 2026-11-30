-- Script de criação do banco - Papelaria
CREATE DATABASE IF NOT EXISTS papelaria
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE papelaria;

CREATE TABLE IF NOT EXISTS produto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  preco DECIMAL(10,2) NOT NULL
);

INSERT INTO produto (nome, categoria, preco) VALUES
  ('Caderno universitário 10 matérias', 'Cadernos', 24.90),
  ('Caneta esferográfica azul', 'Escrita', 2.50),
  ('Lápis grafite HB', 'Escrita', 1.80),
  ('Borracha branca', 'Escrita', 1.50),
  ('Papel sulfite A4 (500 folhas)', 'Papéis', 32.00),
  ('Tesoura sem ponta', 'Acessórios', 7.90);
