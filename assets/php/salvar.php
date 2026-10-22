<?php
require_once __DIR__ . "/conexao.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: ../html/contato (1).html#formulario");
    exit;
}

$nome     = trim($_POST["nome"] ?? "");
$email    = trim($_POST["email"] ?? "");
$mensagem = trim($_POST["mensagem"] ?? "");

if ($nome === "" || !filter_var($email, FILTER_VALIDATE_EMAIL) || $mensagem === "") {
    header("Location: ../html/contato (1).html?erro=1#formulario");
    exit;
}

if (mb_strlen($nome) > 100 || mb_strlen($email) > 150 || mb_strlen($mensagem) > 2000) {
    header("Location: ../html/contato (1).html?erro=1#formulario");
    exit;
}

try {
    $sql = "INSERT INTO mensagens (nome, email, mensagem) VALUES (:nome, :email, :mensagem)";
    $consulta = $conexao->prepare($sql);

    $executou = $consulta->execute([
        ':nome'     => $nome,
        ':email'    => $email,
        ':mensagem' => $mensagem
    ]);

    if ($executou) {
        header("Location: ../html/contato (1).html?sucesso=1#formulario");
        exit;
    }
} catch (PDOException $e) {
    header("Location: ../html/contato (1).html?erro=1#formulario");
    exit;
}

header("Location: ../html/contato (1).html?erro=1#formulario");
exit;