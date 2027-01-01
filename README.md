# TreinOPP para alunos · Expo SDK 58

Aplicativo Expo para acompanhar aulas, agendamentos, treinos prescritos, séries, progresso, comunidade, perfil, privacidade, assinatura, mensalidades e [avisos](docs/PUSH_NOTIFICATIONS.md). O painel e este app usam a mesma [API Go](https://github.com/Joao-AugustoPF/treinopp-platform/tree/main/backend) e a mesma identidade. O login nativo de aluno usa campos do app e Authorization Code com PKCE. Apenas o Keycloak recebe a senha. O app mantém o token de renovação no SecureStore do dispositivo.

## Navegação

- **Triagem de treino** aparece no início quando o profissional envia uma ficha ao app. Também fica no perfil. O aluno pode recusar, continuar depois ou marcar uma região na figura ou na lista. A revisão do treino é do profissional.
- **Perfil → Privacidade** permite solicitar a exclusão da conta e acompanhar ou cancelar o pedido. Antes de aceitar um convite, essa opção fica em **Meus espaços**. A análise é manual.

- **Início** mostra o treino pendente ou em andamento, a semana no fuso do espaço, o próximo compromisso, a comunidade e os avisos.
- **Treinos** abre a ficha prescrita. Cada série salva volta da API com repetições e carga. O aluno pode continuar em outra sessão, consultar as instruções, acompanhar o descanso e concluir a ficha.
- **Agenda** reúne aulas, reservas, fila de espera e avaliações. **Progresso** reúne medidas e histórico.
- **Perfil** concentra os dados pessoais, a foto, a troca de espaço, as mensalidades e as preferências.

A conta é a mesma do painel. Cada espaço só aparece se a API devolver o papel de aluno com o respectivo cadastro. A gestão da academia e do personal fica no painel. Ao trocar de espaço, as telas e os dados da sessão anterior são descartados.

O aluno consulta as medidas registradas pelo treinador responsável. A unidade escolhe o acesso a treinos e reservas em **Planos → Regras de matrícula → App do aluno**. Por padrão é preciso ter matrícula vigente, mensalidades emitidas até a data de vencimento e nenhuma parcela vencida em aberto. A unidade pode exigir só matrícula vigente ou aceitar o vínculo ativo. Conta, histórico e mensalidades continuam disponíveis para regularização. Matrícula congelada ou trancada preserva o histórico e as cobranças existentes. Novos registros, reservas e autorizações de recorrência ficam indisponíveis durante a pausa. A API continua validando cada operação.

## Preparação local

1. No projeto do painel, inicie o [ambiente local](https://github.com/Joao-AugustoPF/treinopp-platform/tree/main/backend/dev), aplique as migrações e inicie a API. Mantenha o emissor `http://127.0.0.1:18981/realms/treinopp` e a API em `http://127.0.0.1:18980`. No painel cadastre uma academia ou um espaço de personal trainer e um aluno com e-mail de teste. Gere um convite para essa pessoa.
2. Use Node 22.14 ou posterior, Yarn Classic e, para Android, o JDK 17, Android SDK e um emulador com navegador. Instale as dependências com `yarn install --frozen-lockfile`. O app local usa os endereços indicados em [.env.example](.env.example). O acesso HTTP só existe em desenvolvimento no loopback. A configuração nativa de desenvolvimento exige recompilação quando mudar.
3. Em PowerShell, com um único emulador ligado, rode os comandos abaixo. Use `adb -s SERIAL` se houver mais de um. O comando Expo compila um cliente de desenvolvimento nativo.

```powershell
$env:TREINOPP_LOCAL = '1'
adb reverse tcp:8081 tcp:8081
adb reverse tcp:18980 tcp:18980
adb reverse tcp:18981 tcp:18981
yarn android
```

Depois da instalação, use `yarn start --dev-client --localhost`. O app confere o retorno `treinopp://auth/callback`, o emissor e o estado na resposta HTTP, sem abrir o link. No simulador iOS em um Mac com Xcode, use `yarn ios`. Para dispositivo físico, configure endereços HTTPS acessíveis para a API e o emissor. Mantenha o emissor idêntico ao esperado pela API. Ao exportar ou distribuir, remova `TREINOPP_LOCAL` e informe `EXPO_PUBLIC_TREINOPP_API` e `EXPO_PUBLIC_TREINOPP_ISSUER` com HTTPS. Essas variáveis ficam visíveis no pacote. Nunca inclua credenciais nelas.

### Quem já tinha o app anterior

O cliente nativo do SDK 53 precisa ser recompilado. Antes de gerar o projeto novamente, guarde alterações locais das pastas nativas fora do repositório. Com `TREINOPP_LOCAL=1`, execute `yarn expo prebuild --platform android --no-install` e depois `yarn android`. O [plugin para Windows](plugins/with-windows-cmake.js) limita o tamanho dos caminhos do CMake e o número de compilações C++ simultâneas no módulo do app.

## Compatibilidade e entrega

O [material para as lojas](docs/LOJAS.md) reúne a descrição do app, o preparo do acesso de demonstração e o roteiro de avaliação.

Para homologar sem SMTP, use o perfil interno `piloto` do EAS. Ele aponta para os mesmos servidores de produção com `EXPO_PUBLIC_TREINOPP_CADASTRO=fechado`. A entrada e o convite exigem conta existente. Até o link direto de cadastro exibe a tela de login. O bloqueio de cadastro e recuperação é aplicado pelo Keycloak. Depois de habilitar e validar os dois fluxos no servidor, gere outro pacote com o perfil `production` e homologue antes de enviar às lojas.

O perfil `production` em `eas.json` usa `https://api.treinopp.com` e `https://login.treinopp.com/realms/treinopp`. Evite definir valores concorrentes no ambiente remoto do EAS. Confira o pacote antes do envio. O ambiente `preview` é independente. Configure nele `EXPO_PUBLIC_TREINOPP_API` com a origem HTTPS sem `/v1` e `EXPO_PUBLIC_TREINOPP_ISSUER` com o endereço HTTPS do realm de homologação. Não inclua arquivos privados do servidor no app.

Para push no Android, configure `GOOGLE_SERVICES_JSON` como arquivo para `com.treinopp.app` no EAS e associe as credenciais de envio no projeto Expo. Confira as credenciais da Apple e o recebimento nos dois sistemas em aparelhos físicos antes de ativar o envio pelo servidor.

O app deste checkout usa a API `/v1`. Na web, no cadastro e na recuperação habilitados, a autenticação continua no navegador. Versões que ainda acessam Appwrite precisam ser substituídas antes da ativação de contas. A versão pública e os números das lojas devem ser conferidos no momento da distribuição. O perfil EAS de produção rejeita a API local, endereços ausentes e URLs com credenciais. As chaves privadas pertencem ao servidor.

O [workflow de verificação](.github/workflows/treinopp-app.yml) roda testes, tipos, lint e exportação de JavaScript para Android e iOS com endereços de exemplo. A assinatura nativa e a publicação são etapas separadas. Para conferir a igualdade do contrato com o checkout vizinho, na raiz do app rode `node ../treinopp/backend/clientes/verificar.mjs ../treinopp/backend/api/openapi.yaml types/treinopp-api.d.ts` após instalar as ferramentas em `../treinopp/backend/clientes`.

## Conferência

- Entre com o e-mail e a senha do aluno na tela inicial. Teste a saída e a entrada por convite. Se o cadastro estiver aberto, crie a conta pelo navegador. A recuperação de senha fica no Keycloak. O correio local usa o Mailpit em `http://127.0.0.1:18984`. Aceite o convite da academia ou do personal em **Meus espaços** e confira o vínculo selecionado. Cada espaço mantém seus dados separados.
- Reserve a última vaga com duas contas, reinicie o app e verifique a reserva vencedora. Registre duas séries, veja o progresso e confira os dados depois de uma nova sessão. Confira também a troca de espaço.
- Use o painel para associar o plano e gerar a mensalidade. A tela de pagamento abre o Checkout Pro para o vendedor do espaço selecionado e reconsulta a API ao voltar. A confirmação depende da conciliação do servidor. Sem vendedor configurado, teste a baixa manual no painel.
- Em **Mensalidades**, abra **Pagamento automático**, selecione a assinatura e confira o valor. Autorize a recorrência no Mercado Pago de teste. Ao voltar, confira a situação atualizada pela API. Verifique o cancelamento com confirmação e a continuidade do plano. O cancelamento da recorrência mantém as mensalidades em aberto.
- Para repetir os testes locais, use `yarn typecheck`, `yarn test` e `yarn lint`. Para verificar os pacotes JavaScript com os endereços HTTPS de homologação, use `yarn expo export --platform android --platform ios`. Verifique também em dispositivos antes de distribuir.
- O arquivo [types/treinopp-api.d.ts](types/treinopp-api.d.ts) é gerado do contrato do servidor. Após alterar o contrato, em `treinopp/backend` rode `node api/gerar.mjs` e `npm --prefix clientes run gerar`. Sincronize `clientes/api.d.ts` com este arquivo e repita os testes dos dois clientes.

## Identidade e exercícios

Os componentes em [src/ui](src/ui) usam Inter, a marca TreinOPP e os ícones locais do painel. As seis imagens de movimento compartilhadas com o painel ficam em [assets/images/movements.png](assets/images/movements.png). A ilustração só aparece para um exercício correspondente. Os demais usam os dados da ficha e o vídeo do espaço quando disponível.

A [foto de entrada e cadastro](assets/images/gym.jpg) é de [Shan A. Rajpoot](https://unsplash.com/photos/man-working-out-at-a-gym-back-turned-QkK7NtsPrJM), sob a [licença do Unsplash](https://unsplash.com/license). O app inclui a foto localmente e aplica o degradê na interface.

Cada espaço nasce com 708 exercícios. O app exibe os exercícios escolhidos pelo treinador na prescrição, as instruções disponíveis e o vídeo próprio do espaço, se houver. Os dados são uma adaptação em português do [catálogo de exercícios](https://github.com/movekit-dev/exercise-database) de [MoveKit](https://movekit.com) sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A importação exclui as mídias de demonstração. Consulte o [registro da versão, adaptações e licença](https://github.com/Joao-AugustoPF/treinopp-platform/tree/main/backend/catalogo).
