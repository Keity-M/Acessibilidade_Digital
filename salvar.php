<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: contato.html#formulario");
    exit;
}

$nome = trim($_POST["nome"]);
$email = trim($_POST["email"]);
$mensagem = trim($_POST["mensagem"]);

if ($nome === "" || !filter_var($email, FILTER_VALIDATE_EMAIL) || $mensagem === "") {
    header("Location: contato.html?erro=1#formulario");
    exit;
}

include "conexao.php";

$sql = "INSERT INTO mensagens (nome, email, mensagem) VALUES (?, ?, ?)";
$consulta = mysqli_prepare($conexao, $sql);
mysqli_stmt_bind_param($consulta, "sss", $nome, $email, $mensagem);

if (mysqli_stmt_execute($consulta)) {
    header("Location: contato.html?enviado=1#formulario");
} else {
    header("Location: contato.html?erro=1#formulario");
}

mysqli_stmt_close($consulta);
mysqli_close($conexao);
exit;
