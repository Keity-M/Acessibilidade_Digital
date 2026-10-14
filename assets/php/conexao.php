<?php
// Arquivo principal de conexão com o banco de dados.
$servidor = "localhost";
$usuario = "root";
$senha = "";
$banco = "acessibilidade_web";

$conexao = mysqli_connect($servidor, $usuario, $senha);

if (!$conexao) {
    die("Erro ao conectar com o MySQL: " . mysqli_connect_error());
}

$sqlBanco = "CREATE DATABASE IF NOT EXISTS `" . mysqli_real_escape_string($conexao, $banco) . "` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci";
if (!mysqli_query($conexao, $sqlBanco)) {
    die("Erro ao criar o banco de dados: " . mysqli_error($conexao));
}

$conexao = mysqli_connect($servidor, $usuario, $senha, $banco);
if (!$conexao) {
    die("Erro ao conectar com o banco de dados: " . mysqli_connect_error());
}

mysqli_set_charset($conexao, "utf8mb4");

$sqlTabela = "CREATE TABLE IF NOT EXISTS mensagens (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    mensagem TEXT NOT NULL,
    criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;";

if (!mysqli_query($conexao, $sqlTabela)) {
    die("Erro ao criar a tabela de mensagens: " . mysqli_error($conexao));
}
