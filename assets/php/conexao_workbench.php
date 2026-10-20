<?php
$host    = "localhost";
$porta   = "3306";
$banco   = "acessibilidade_web";
$usuario = "root";
$senha   = "sua_senha";

$dsn = "mysql:host={$host};port={$porta};dbname={$banco};charset=utf8mb4";

try {
    $conexao = new PDO($dsn, $usuario, $senha, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    $sqlTabela = "CREATE TABLE IF NOT EXISTS mensagens (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL,
        mensagem TEXT NOT NULL,
        criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";

    $conexao->exec($sqlTabela);

    echo " Conexão realizada com sucesso e tabela verificada!";

} catch (PDOException $e) {
    die("Erro ao conectar ou preparar o banco de dados: " . $e->getMessage());
}