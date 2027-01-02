# TreinOPP · Alunos no iOS

[Versão na Apple](https://appstoreconnect.apple.com/apps/6748577565/distribution/ios/version/inflight) · [TestFlight](https://appstoreconnect.apple.com/apps/6748577565/testflight) · [Privacidade](https://appstoreconnect.apple.com/apps/6748577565/distribution/privacy)

| Campo | Valor |
| --- | --- |
| Nome | TreinOPP |
| Subtítulo | Treinos, aulas e progresso |
| Idioma e categoria | Português (Brasil) · Saúde e fitness |
| Bundle ID · SKU | `com.treinopp.app` · `Tre-SA` |
| Download | Gratuito no Brasil, lançamento manual após homologação |
| Suporte | https://painel.treinopp.com/suporte/ |
| Política | https://painel.treinopp.com/privacy-policy/ |
| Exclusão | https://painel.treinopp.com/how-delete-account/ |
| Palavras-chave | academia,musculação,exercícios,séries,carga,repetições,ficha,agenda,reserva,personal,aluno |

## Página do produto

**Texto promocional**

Do primeiro exercício à última série, acompanhe a ficha do seu treinador, registre as cargas e reserve sua próxima aula.

**Descrição**

Abra o TreinOPP para ver o treino do dia e os próximos horários da sua academia ou do seu personal.

**Treine no seu ritmo**

Consulte as orientações de cada exercício, registre repetições e cargas e acompanhe o intervalo entre as séries. Se precisar parar, retome de onde ficou.

**Organize sua semana**

Confira horários, reserve aulas, acompanhe a fila de espera e cancele uma reserva quando seus planos mudarem.

**Veja sua evolução**

Revisite treinos concluídos e acompanhe suas medidas. Quando o treinador enviar uma ficha de triagem, você pode respondê-la no app e marcar regiões no mapa corporal.

O TreinOPP é para alunos de academias e profissionais que usam a plataforma. Entre com uma conta existente. Se precisar de acesso ou de um convite, fale com sua equipe. Os recursos disponíveis dependem do seu vínculo.

## Compilação para TestFlight

A primeira [compilação 1.0.0 (6)](https://expo.dev/accounts/joaoaugustopfpf/projects/treinopp/builds/86f7f496-8d6a-41c9-bb96-6a2cd9c6681d) foi entregue ao grupo interno **TreinOPP · Homologação**. A distribuição automática está desligada. O App Store Connect recebeu a versão de teste e a ficha está em preparação.

O perfil `testflight` herda os servidores públicos do perfil de produção e mantém o cadastro fechado. O perfil `piloto` é interno e serve a outro tipo de instalação. O número de compilação é remoto. Não troque o projeto Expo, o ID da Apple nem o retorno `treinopp://auth/callback`.

1. Rode `npm run test:contract` com o projeto do painel ao lado. Depois rode `npm test`, `npm run typecheck`, `npm run lint` e `npm run check:ios`. O último comando verifica as permissões e a exportação de JavaScript para iOS. A compilação nativa ocorre em macOS.
2. Confira a cota e o perfil de distribuição. Para uma **nova** versão autorizada use `eas build --platform ios --profile testflight --freeze-credentials --non-interactive`. Aguarde o resultado e confira o número gerado. Não envie uma versão que a Apple já recebeu.
3. Quando a chave de envio do app estiver vinculada, use `eas submit --platform ios --profile testflight --id ID_DA_COMPILACAO` com o ID verificado. O [envio pelo Expo](https://docs.expo.dev/submit/ios/) coloca a compilação no App Store Connect. Acompanhe o processamento e os avisos da Apple. A escolha de testadores e o envio à revisão são separados.
4. Mantenha as chaves e os acessos de revisão fora do repositório, das capturas e dos artefatos de compilação. Não habilite cadastro, recuperação, mensagens externas ou cobranças para a demonstração.

## EAS Update do piloto

Os perfis `testflight` e `piloto` recebem atualizações pelo canal `piloto`. As compilações iOS 12 e Android 4 e 5 saíram sem esse suporte. Cada plataforma precisa de uma primeira compilação com `expo-updates` instalado. O runtime acompanha `expo.version`. Ao trocar módulos nativos, permissões ou configuração nativa, altere a versão e gere uma compilação compatível antes de distribuir mudanças que dependem dela.

Para atualizar apenas JavaScript e recursos, use os servidores do perfil `testflight`. O comando de atualização não herda o campo `env` do perfil de compilação. Confira o cadastro fechado e os dois domínios no pacote antes de enviá-lo. No PowerShell, exporte em uma pasta nova e use a mesma pasta na publicação autorizada.

```powershell
$perfis = (Get-Content -Raw eas.json | ConvertFrom-Json).build
$env:EAS_BUILD_PROFILE = 'testflight'
$env:EXPO_PUBLIC_TREINOPP_API = $perfis.production.env.EXPO_PUBLIC_TREINOPP_API
$env:EXPO_PUBLIC_TREINOPP_ISSUER = $perfis.production.env.EXPO_PUBLIC_TREINOPP_ISSUER
$env:EXPO_PUBLIC_TREINOPP_CADASTRO = $perfis.testflight.env.EXPO_PUBLIC_TREINOPP_CADASTRO
$pasta = 'dist/piloto-' + (Get-Date -Format 'yyyyMMddHHmmss')
node node_modules/expo/bin/cli export --platform ios --platform android --dump-assetmap --output-dir $pasta
if ($LASTEXITCODE -ne 0) { throw 'Falha ao exportar o piloto.' }
```

Após a validação, use `eas update --channel piloto --environment production --platform all --input-dir $pasta --skip-bundler --message "Descrição da mudança"`. Confirme no Expo o grupo, as duas plataformas e a versão do runtime. A publicação do aplicativo não implanta a API nem o painel.

## Homologação

Use um aluno dedicado da TreinOPP Demo, já vinculado, sem permissões de equipe e sem mensalidades. Informe as credenciais apenas nos campos privados da Apple. Confira o acesso novamente antes da revisão. Reserve exclusão definitiva para uma conta descartável em ambiente de QA.

- Entre no próprio app com e-mail e senha. Confira a rejeição de senha incorreta, o preenchimento automático, a persistência ao reabrir e a saída sem navegador. Teste o convite com uma segunda conta em homologação.
- Em **Treinos**, registre uma série, reinicie e retome a ficha. Abra a demonstração, se disponível, e verifique o descanso. Reserve uma aula de teste em **Agenda** e cancele. Confira o histórico em **Progresso**.
- Teste negação de acesso à câmera, seleção de foto, remoção, recusa de notificações e saída. Confira **Perfil → Privacidade → Solicitar exclusão da conta** até a confirmação. Valide a triagem com dados fictícios e recuse a autorização em um segundo ensaio.
- Teste rede indisponível, textos maiores, VoiceOver e ambas as aparências em iPhone e iPad. Verifique suporte e privacidade antes de entrar. Não declare recursos de acessibilidade sem validar todas as tarefas centrais.

## Integração nativa no piloto

O cliente `treinopp-app` usa o desafio de senha do Keycloak da plataforma e o código de autorização com PKCE S256. O app não abre a URL de retorno. Exige uma sessão nova e o formulário `kc-form-login` com a ação `login-actions/authenticate` do emissor configurado. Recusa destinos alternativos e não executa HTML. A senha não vai para a API da academia. A saída apaga a sessão local e revoga a renovação.

Ao trocar a versão ou o tema do Keycloak, homologue novamente esse contrato. O piloto usa senha de conta verificada. Etapas adicionais como OTP ou troca obrigatória de senha interrompem o acesso e exigem atendimento. O cadastro e a recuperação continuam fechados no piloto. O painel web continua com o fluxo no navegador.

## Capturas em retrato

Use o app rodando em aparelho ou simulador iOS. Capture Início, Treinos com uma ficha aberta, Registro de série, Agenda e Progresso. Prefira dados de demonstração, sem notificações pessoais nem informações de saúde. Mantenha os originais. As cinco imagens antigas de gestão já foram desvinculadas, mas permanecem na biblioteca da Apple. Não reaproveite imagens da versão antiga, Android ou navegador.

| Destino da ficha | Dimensões em pixels |
| --- | --- |
| iPhone com Dynamic Island, tela média | 1179 × 2556 ou 1206 × 2622 |
| iPad, tela de 13 polegadas | 2048 × 2732 ou 2064 × 2752 |

Consulte as [especificações de capturas da Apple](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/) no dia do envio.

## Conferência das declarações

A equipe responsável precisa conferir os dados efetivamente retidos na API, no Keycloak, nos provedores e nos SDKs antes de publicar as respostas de [privacidade da Apple](https://developer.apple.com/app-store/app-privacy-details/).

| Uso observado | O que conferir |
| --- | --- |
| Conta, vínculo, perfil e convites | Nome, e-mail, identificador de usuário e foto de perfil associados à conta. Verificar telefone e endereço conforme o cadastro feito fora do app. |
| Treinos, histórico e triagem opcional | Atividade física e saúde, inclusive medidas e marcações corporais. Verificar finalidade e autorizações para personalização e qualquer compartilhamento com provedores de IA. |
| Agenda, comunidade e avisos | Reservas, interações, preferências e identificador de dispositivo para notificações. Só administrador e treinador publicam na comunidade. Conferir denúncia, bloqueio, filtragem e resposta a incidentes. |
| Mensalidades | Histórico de compras e identificadores dos pagamentos. O checkout é externo. Confirmar os tipos de serviço vendidos antes de habilitar cobranças. |
| Suporte, logs e diagnóstico | Conferir o que é enviado, associado à conta, retido ou compartilhado. Não presumir coleta de falhas, desempenho, mensagens, localização ou rastreamento publicitário com base na ficha antiga. |

Revise classificação etária, direitos de conteúdo e restrições por território. Confira as licenças de fotos, exercícios e vídeos. O README registra as atribuições conhecidas. Verifique o relatório de privacidade e o SDK do binário assinado, inclusive as dependências nativas. Veja as [diretrizes de revisão](https://developer.apple.com/app-store/review/guidelines/), os [requisitos de envio](https://developer.apple.com/app-store/submitting/) e as [orientações do Expo sobre manifestos](https://docs.expo.dev/guides/apple-privacy/).
