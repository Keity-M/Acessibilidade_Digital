<?php
// Arquivo principal de conexão com o PostgreSQL
$host  = "localhost";
$porta = "5432"; // Porta padrão do PostgreSQL
$banco = "acessibilidade_web";
$usuario = "postgres"; // Altere para o seu usuário do PostgreSQL
$senha   = "sua_senha"; // Altere para a sua senha do PostgreSQL

$dsn = "pgsql:host={$host};port={$porta};dbname={$banco};";

try {
    $conexao = new PDO($dsn, $usuario, $senha, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    // Garante a criação da tabela no PostgreSQL caso ela ainda não exista
    $sqlTabela = "CREATE TABLE IF NOT EXISTS mensagens (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL,
        mensagem TEXT NOT NULL,
        criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );";

    $conexao->exec($sqlTabela);

} catch (PDOException $e) {
    die("Erro ao conectar ou preparar o banco de dados: " . $e->getMessage());
}