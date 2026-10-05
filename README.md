# Acessibilidade_Digital
Desenvolvimento de um site sobre Acessibilidade Digital.

# Acessibilidade em Foco

Site educativo sobre acessibilidade digital para pessoas com baixa visão. O projeto tem uma página inicial e quatro páginas temáticas em HTML. O PHP envia os dados do formulário ao MySQL.

## Executar no XAMPP

1. Abra o MySQL Workbench e conecte ao seu servidor MySQL local.
2. Abra o arquivo `database.sql` no Workbench e clique no botão de executar (raio).
3. Em `conexao.php`, coloque o usuário e a senha da sua conexão MySQL.
4. Inicie o Apache no XAMPP e acesse `http://localhost/site_acessivel/index.html`.
5. Use o menu para abrir `sobre.html`, `barreiras.html`, `recursos.html` e `contato.html`.
6. Envie uma mensagem pelo formulário.
7. No Workbench, atualize a lista de tabelas e consulte `acessibilidade_web` > `mensagens`.

## Recursos do painel

| Recurso | Para que serve? | Por que escolhemos? |
| --- | --- | --- |
| Aumentar texto | Amplia progressivamente o conteúdo. | Algumas pessoas com baixa visão precisam de letras maiores. |
| Diminuir texto | Reduz a ampliação até o tamanho padrão. | Permite ajustar a leitura ao conforto de cada pessoa. |
| Alto contraste | Aplica uma paleta com forte diferença entre texto e fundo. | Contraste pode facilitar a distinção dos elementos. |
| Espaçar linhas | Aumenta o espaço entre linhas e parágrafos. | O texto pode ficar mais fácil de acompanhar. |
| Destacar links | Aplica realce, contorno e sublinhado aos links. | Ajuda a localizar caminhos de navegação sem depender só da cor. |
| Guia de leitura | Mostra uma faixa que acompanha o ponteiro; setas para cima/baixo também movem a faixa. | Pode ajudar a manter o foco em uma linha. |
| Cursor ampliado | Troca o ponteiro por um cursor local de maior visibilidade. | Ajuda a localizar o ponteiro na página. |
| Fundo suave | Aplica tons mais suaves ao fundo e às áreas claras da página. | Algumas pessoas com baixa visão também têm sensibilidade à claridade. |

## Explicação de dois recursos

### Aumentar texto

- HTML: botão com `data-action="font-up"`.
- CSS: tamanhos tipográficos são calculados com `--text-scale`.
- JavaScript: o listener de clique aumenta a escala em 0,1, com limite de 150%, e atualiza a propriedade no elemento raiz.
- Fluxo: clique > listener > atualiza `--text-scale` > CSS recalcula tamanhos > conteúdo ampliado.

### Alto contraste

- HTML: botão com `data-action="contrast"` e `aria-pressed`.
- CSS: `body.high-contrast` define cores de texto e fundo com forte contraste.
- JavaScript: alterna a classe `high-contrast` no `body` e atualiza o estado do botão.
- Fluxo: clique > listener > alterna classe > CSS aplica a paleta > página muda.

## Formulário e banco de dados

`contato.html` contém o formulário com `method="post"` e destino `salvar.php`. O navegador envia nome, e-mail e mensagem; `salvar.php` valida os campos, inclui `conexao.php` e executa um `INSERT` preparado com `mysqli`. A tabela `mensagens`, criada pelo script `database.sql`, armazena os registros. Para conferir, abra a tabela no MySQL Workbench e consulte as linhas.

Os dados não são apresentados publicamente na página. O acesso e o armazenamento são apenas para a demonstração local do projeto.
