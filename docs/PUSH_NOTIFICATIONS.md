# Avisos do TreinOPP

A caixa de avisos é uma consulta autenticada à API Go. Cada conta tem sua própria caixa em cada academia. A lista funciona em navegador ou emulador sem ativar a entrega pelo Expo. O app atualiza a lista ao entrar, retomar a sessão e receber um aviso, e a cada minuto com o aplicativo aberto. Abrir a notificação do sistema leva à caixa.

## O que o aluno recebe

A equipe envia comunicados pelo painel. A API também prepara avisos de treino atribuído, cancelamento de aula com reserva, publicação nova de treinador seguido que pediu notificação e mensalidade vencendo ou vencida sem baixa. O servidor verifica o vínculo, a visibilidade e a situação da origem. A leitura ou limpeza da caixa suprime entregas ainda pendentes.

- `GET /v1/academias/{id}/notificacoes` lista os registros em páginas de 20 no app. O contador de não lidas abrange todas as páginas. A exclusão de todas as páginas pede confirmação. `PUT` marca como lidos e `DELETE` limpa a caixa. Acrescente o ID no caminho para agir sobre um aviso.
- `PUT /v1/academias/{id}/dispositivos` registra o token de push depois da autorização nativa. `DELETE` remove o registro desta conta. Ambos recebem o campo `token`. Não inclua o token em relatórios de erro ou mensagens.
- O acesso a uma nova academia registra o aparelho para a seleção ativa quando autorizado. Ao trocar a academia, sair ou desativar avisos, o app solicita a remoção do vínculo anterior. A permissão do sistema e a rotação do token são verificadas ao voltar ao primeiro plano. Com falha de rede a remoção pode não chegar ao servidor. A troca de conta invalida a destinação anterior ao registrar o mesmo token. Desative a preferência de notificações no perfil para impedir o envio àquela conta. Ocultar o ícone da caixa é uma preferência visual separada.

## Teste local e homologação

No projeto do servidor, rode `go run ./cmd/avisos` em `backend` com a conexão do banco local. Acrescente `-repetir` para repetir a cada minuto. Sem habilitar o Expo, este comando prepara os registros sem enviar mensagens. Use `node qa/testar.mjs` para testar com PostgreSQL descartável e transporte controlado. O [guia do servidor](https://github.com/Joao-AugustoPF/treinopp-platform/tree/main/backend/internal/avisos) descreve a ativação explícita e a consulta de recibos.

Para homologar a entrega push, use um cliente nativo em aparelho físico. Confira o projeto de desenvolvimento, as credenciais FCM ou APNs e a permissão do sistema. No Android defina `GOOGLE_SERVICES_JSON` com o caminho do arquivo da aplicação `com.treinopp.app` durante a geração nativa. Não versionar o arquivo. Use a [orientação de configuração do Expo](https://docs.expo.dev/push-notifications/push-notifications-setup/).

Em homologação use contas de teste. Confirme um envio, o retorno à caixa, leitura em outro cliente, remoção ao sair, troca de conta no mesmo aparelho e recusa após revogar acesso. A aprovação do ticket pelo Expo não comprova leitura. Uma interrupção entre entrega e gravação do recibo pode causar repetição do alerta. A caixa tem um único item por evento e conta.
