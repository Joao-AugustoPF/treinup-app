# TreinOPP para alunos

Aplicativo Expo para acompanhar aulas, agendamentos, treinos prescritos, séries, progresso, comunidade, perfil, privacidade, assinatura, mensalidades e [avisos](docs/PUSH_NOTIFICATIONS.md). O painel e este app usam a mesma [API Go](https://github.com/Joao-AugustoPF/treinopp-platform/tree/main/backend) e a mesma identidade. O app usa o navegador do sistema com Authorization Code e PKCE. O token de renovação fica no SecureStore do dispositivo.

## Preparação local

1. No projeto do painel, inicie o [ambiente local](https://github.com/Joao-AugustoPF/treinopp-platform/tree/main/backend/dev), aplique as migrações e inicie a API. Mantenha o emissor `http://127.0.0.1:18981/realms/treinopp` e a API em `http://127.0.0.1:18980`. No painel cadastre uma academia ou um espaço de personal trainer e um aluno com e-mail de teste. Gere um convite para essa pessoa.
2. Use Node 22, Yarn Classic e, para Android, o JDK 17, Android SDK e um emulador com navegador. Instale as dependências com `yarn install --frozen-lockfile`. O app local usa os endereços indicados em [.env.example](.env.example). O acesso HTTP só existe em desenvolvimento no loopback. A configuração nativa de desenvolvimento exige recompilação quando mudar.
3. Em PowerShell, com um único emulador ligado, rode os comandos abaixo. Use `adb -s SERIAL` se houver mais de um. O comando Expo compila um cliente de desenvolvimento nativo.

```powershell
$env:TREINOPP_LOCAL = '1'
adb reverse tcp:8081 tcp:8081
adb reverse tcp:18980 tcp:18980
adb reverse tcp:18981 tcp:18981
yarn android
```

Depois da instalação, use `yarn start --dev-client --localhost`. O retorno do login é `treinopp://auth/callback`. No simulador iOS em um Mac com Xcode, use `yarn ios`. Para dispositivo físico, configure endereços HTTPS acessíveis para a API e o emissor. Mantenha o emissor idêntico ao esperado pela API. Ao exportar ou distribuir, remova `TREINOPP_LOCAL` e informe `EXPO_PUBLIC_TREINOPP_API` e `EXPO_PUBLIC_TREINOPP_ISSUER` com HTTPS. Essas variáveis ficam visíveis no pacote. Nunca inclua credenciais nelas.

## Compatibilidade e entrega

O app deste checkout usa a API `/v1` e autenticação pelo navegador. Versões que ainda acessam Appwrite precisam ser substituídas antes da ativação de contas. A versão pública e os números das lojas devem ser conferidos no momento da distribuição. O perfil EAS de produção rejeita a API local, endereços ausentes e URLs com credenciais. Configure os dois endereços HTTPS no ambiente de build. As chaves privadas pertencem ao servidor.

O [workflow de verificação](.github/workflows/treinopp-app.yml) roda testes, tipos, lint e exportação de JavaScript para Android e iOS com endereços de exemplo. A assinatura nativa e a publicação são etapas separadas. Para conferir a igualdade do contrato com o checkout vizinho, na raiz do app rode `node ../treinopp/backend/clientes/verificar.mjs ../treinopp/backend/api/openapi.yaml types/treinopp-api.d.ts` após instalar as ferramentas em `../treinopp/backend/clientes`.

## Conferência

- Entre com a conta do aluno ou cadastre-a pelo navegador. A recuperação de senha fica no Keycloak. O correio local usa o Mailpit em `http://127.0.0.1:18984`. Aceite o convite da academia ou do personal em **Meus espaços** e confira o vínculo selecionado. Cada espaço mantém seus dados separados.
- Reserve a última vaga com duas contas, reinicie o app e verifique a reserva vencedora. Registre duas séries, veja o progresso e confira os dados depois de uma nova sessão. Confira também a troca de espaço.
- Use o painel para associar o plano e gerar a mensalidade. A tela de pagamento abre o Checkout Pro para o vendedor do espaço selecionado e reconsulta a API ao voltar. A confirmação depende da conciliação do servidor. Sem vendedor configurado, teste a baixa manual no painel.
- Em **Mensalidades**, abra **Pagamento automático**, selecione a assinatura e confira o valor. Autorize a recorrência no Mercado Pago de teste. Ao voltar, confira a situação atualizada pela API. Verifique o cancelamento com confirmação e a continuidade do plano. O cancelamento da recorrência mantém as mensalidades em aberto.
- Para repetir os testes locais, use `yarn typecheck`, `yarn test` e `yarn lint`. Para verificar os pacotes JavaScript com os endereços HTTPS de homologação, use `yarn expo export --platform android --platform ios`. Verifique também em dispositivos antes de distribuir.
- O arquivo [types/treinopp-api.d.ts](types/treinopp-api.d.ts) é gerado do contrato do servidor. Após alterar o contrato, em `treinopp/backend` rode `node api/gerar.mjs` e `npm --prefix clientes run gerar`. Sincronize `clientes/api.d.ts` com este arquivo e repita os testes dos dois clientes.

## Exercícios

Cada espaço nasce com 708 exercícios. O app exibe os exercícios escolhidos pelo treinador na prescrição, as instruções disponíveis e o vídeo próprio do espaço, se houver. Os dados são uma adaptação em português do [catálogo de exercícios](https://github.com/movekit-dev/exercise-database) de [MoveKit](https://movekit.com) sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A importação exclui as mídias de demonstração. Consulte o [registro da versão, adaptações e licença](https://github.com/Joao-AugustoPF/treinopp-platform/tree/main/backend/catalogo).
