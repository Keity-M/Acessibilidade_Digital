<?php
$host  = "localhost";
$porta = "5432";
$banco = "acessibilidade_web";
$usuario = "postgres";
$senha   = "sua_senha";

$dsn = "pgsql:host={$host};port={$porta};dbname={$banco};";

try {
    $conexao = new PDO($dsn, $usuario, $senha, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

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