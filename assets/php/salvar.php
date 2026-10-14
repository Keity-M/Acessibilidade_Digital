<?php
require_once __DIR__ . "/conexao.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: ../html/contato (1).html#formulario");
    exit;
}

$nome = trim($_POST["nome"] ?? "");
$email = trim($_POST["email"] ?? "");
$mensagem = trim($_POST["mensagem"] ?? "");

if ($nome === "" || !filter_var($email, FILTER_VALIDATE_EMAIL) || $mensagem === "") {
    header("Location: ../html/contato (1).html?erro=1#formulario");
    exit;
}

if (mb_strlen($nome) > 100 || mb_strlen($email) > 150 || mb_strlen($mensagem) > 2000) {
    header("Location: ../html/contato (1).html?erro=1#formulario");
    exit;
}

$sql = "INSERT INTO mensagens (nome, email, mensagem) VALUES (?, ?, ?)";
$consulta = mysqli_prepare($conexao, $sql);

if (!$consulta) {
    header("Location: ../html/contato (1).html?erro=1#formulario");
    exit;
}

mysqli_stmt_bind_param($consulta, "sss", $nome, $email, $mensagem);

if (mysqli_stmt_execute($consulta)) {
    mysqli_stmt_close($consulta);
    mysqli_close($conexao);
    header("Location: ../html/contato (1).html?sucesso=1#formulario");
    exit;
}

mysqli_stmt_close($consulta);
mysqli_close($conexao);
header("Location: ../html/contato (1).html?erro=1#formulario");
exit;
