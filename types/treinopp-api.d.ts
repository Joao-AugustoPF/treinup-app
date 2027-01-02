export interface paths {
    "/healthz": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Consultar a saúde da API */
        get: operations["getHealth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/readyz": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Consultar a prontidão da API */
        get: operations["getReadiness"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/me/exclusao": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Consultar o pedido de exclusão da própria conta */
        get: operations["consultarExclusao"];
        put?: never;
        /** Solicitar revisão manual ou cancelar o protocolo de exclusão */
        post: operations["alterarExclusao"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Consultar a conta e os vínculos ativos */
        get: operations["minhaConta"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/vinculos/{usuarioId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                usuarioId: components["parameters"]["usuarioId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Revogar o vínculo de outra conta como administrador */
        delete: operations["revogarVinculo"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/equipe/convites": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Convidar funcionário como administrador
         * @description Para treinador informe o cadastro dele na academia. A recepção usa apenas o papel.
         */
        post: operations["convidarFuncionario"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/equipe/aceitar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Aceitar convite de equipe de uso único */
        post: operations["aceitarConviteEquipe"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/equipe": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar equipe como administrador */
        get: operations["listarEquipe"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/minhas-reservas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /**
         * Consultar reservas da própria conta
         * @description Histórico decrescente por início e id. Com inicio, lista em ordem crescente a partir do instante informado, inclusive.
         */
        get: operations["listarMinhasReservas"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/acompanhamento/inativos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** listarInativos */
        get: operations["listarInativos"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/acompanhamento": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** obterAcompanhamento */
        get: operations["obterAcompanhamento"];
        put?: never;
        /** registrarAcompanhamento */
        post: operations["registrarAcompanhamento"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/aulas/series": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Criar série semanal */
        post: operations["criarSerieAulas"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/series-aulas/{serieId}/proximas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                serieId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Cancelar aulas futuras da série */
        delete: operations["cancelarProximasAulasSerie"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/aulas/{aulaId}/espera": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        /** Consultar fila da aula */
        get: operations["listarEsperaAula"];
        put?: never;
        /** Entrar na fila da aula cheia */
        post: operations["entrarEsperaAula"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/aulas/{aulaId}/espera/{esperaId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
                esperaId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Sair da fila da aula */
        delete: operations["sairEsperaAula"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/aulas/{aulaId}/serie": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        /** Consultar série da aula */
        get: operations["obterSerieDaAula"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/aulas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar vagas das aulas que intersectam o intervalo */
        get: operations["listarAulas"];
        put?: never;
        /** Cadastrar aula como administrador ou recepção */
        post: operations["criarAula"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/aulas/{aulaId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        /** Consultar aula da academia */
        get: operations["obterAula"];
        /** Substituir os dados de uma aula futura */
        put: operations["alterarAula"];
        post?: never;
        /** Cancelar uma aula futura preservando o histórico */
        delete: operations["cancelarAula"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/aulas/{aulaId}/reservas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        /** Listar reservas como administração, recepção ou treinador da aula */
        get: operations["listarReservas"];
        put?: never;
        /**
         * Reservar antes do início da aula
         * @description O próprio aluno envia {}. Administrador ou recepção informa alunoId. Reusar a chave com outros parâmetros gera conflito.
         */
        post: operations["reservarVaga"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/reservas/{reservaId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                reservaId: components["parameters"]["reservaId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Cancelar antes do início como titular, administração ou recepção
         * @description Presença já registrada impede o cancelamento. Repetir o cancelamento não libera outra vaga.
         */
        delete: operations["cancelarReserva"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/reservas/{reservaId}/presenca": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                reservaId: components["parameters"]["reservaId"];
            };
            cookie?: never;
        };
        get?: never;
        /**
         * Registrar presença pela administração, recepção ou treinador da aula
         * @description É permitido confirmar antes do início. Repetir mantém uma única presença.
         */
        put: operations["confirmarPresenca"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinadores/{treinadorId}/disponibilidade": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinadorId: components["parameters"]["TreinadorAgendaId"];
            };
            cookie?: never;
        };
        /** Consultar horários semanais do treinador */
        get: operations["consultarDisponibilidadeTreinador"];
        /** Substituir horários semanais no fuso da academia */
        put: operations["salvarDisponibilidadeTreinador"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinadores/{treinadorId}/horarios-disponiveis": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinadorId: components["parameters"]["TreinadorAgendaId"];
            };
            cookie?: never;
        };
        /** Listar horários livres na data local sem dados de alunos */
        get: operations["listarHorariosDisponiveis"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinadores/{treinadorId}/agenda": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinadorId: components["parameters"]["TreinadorAgendaId"];
            };
            cookie?: never;
        };
        /** Consultar aulas e avaliações do treinador */
        get: operations["consultarAgendaTreinador"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/locais-aula": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar locais da academia para administração e recepção */
        get: operations["listarLocaisAula"];
        put?: never;
        /** Salvar ou reutilizar um local da academia para administração e recepção */
        post: operations["cadastrarLocalAula"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/mesa": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar a mesa de trabalho do usuário no espaço ativo */
        get: operations["consultarMesaIA"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/agentes/{codigo}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        get?: never;
        /** Criar ou atualizar agente pessoal por versão */
        put: operations["salvarAgenteIA"];
        post?: never;
        /** Remover agente pessoal sem alterar tarefas existentes */
        delete: operations["removerAgenteIA"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/tarefas/{codigo}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        get?: never;
        /** Criar tarefa privada e opcionalmente colocar na fila */
        put: operations["criarTarefaIA"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Executar ou revisar tarefa pela versão conhecida */
        patch: operations["alterarTarefaIA"];
        trace?: never;
    };
    "/v1/academias/{id}/arquivos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Enviar imagem privada ou vídeo de instrução
         * @description Imagens de até 10 MiB para membros ativos. Vídeos MP4 de até 50 MiB para administradores e treinadores.
         */
        post: operations["enviarArquivo"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/arquivos/{arquivoId}/link": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                arquivoId: number;
            };
            cookie?: never;
        };
        /**
         * Criar link temporário para mídia visível
         * @description O link é uma capacidade de leitura válida por cinco minutos. Não registre o endereço em logs.
         */
        get: operations["linkArquivo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/assistente": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar assistente e modelos do espaço sem expor as chaves */
        get: operations["consultarAssistente"];
        /** Salvar instruções e finalidades do espaço como administrador */
        put: operations["salvarAssistente"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/chat": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Gerar uma resposta para a equipe, sem executar ações nem persistir o diálogo */
        post: operations["conversarAssistente"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/fontes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Conferir as fontes permitidas sem chamar a IA nem consumir cota */
        post: operations["consultarFontesIA"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/materiais": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar referências privadas do operador */
        get: operations["listarMateriaisIA"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/materiais/{codigo}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        get?: never;
        /** Salvar uma referência revisada por versão e nível de uso */
        put: operations["salvarMaterialIA"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/materiais/{codigo}/remover": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Remover a versão conferida da referência */
        post: operations["removerMaterialIA"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/prioridades": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Resumir o dia e os próximos acompanhamentos no fuso da academia */
        get: operations["prioridadesIA"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/assistentes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar a fila privada e as visitas do canal */
        get: operations["consultarAssistentesWhatsApp"];
        /** Definir a autonomia do próprio atendimento */
        put: operations["configurarAssistentesWhatsApp"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/assistentes/acoes/{acaoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                acaoId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Aprovar, encerrar ou esquecer preferências da conversa */
        post: operations["decidirAcaoWhatsApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/assistentes/visitas/{visitaId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                visitaId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Liberar o horário de uma visita futura */
        delete: operations["cancelarVisitaWhatsApp"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/assistentes/treinos/{treinoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinoId: number;
            };
            cookie?: never;
        };
        /** Consultar a duração aprovada de um treino pendente */
        get: operations["consultarDuracaoTreinoIA"];
        /** Autorizar a duração da versão atual ou retirar a autorização com zero */
        put: operations["gravarDuracaoTreinoIA"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/conversas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get: operations["listarConversasWhatsApp"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/conversas/{conversaId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                conversaId: number;
            };
            cookie?: never;
        };
        get: operations["detalharConversaWhatsApp"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/conversas/{conversaId}/acao": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                conversaId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["agirConversaWhatsApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/equipe": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get: operations["listarEquipeAtendimentoWhatsApp"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/equipe/disponibilidade": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put: operations["alterarDisponibilidadeAtendimentoWhatsApp"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/distribuicao": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get: operations["consultarDistribuicaoWhatsApp"];
        put: operations["alterarDistribuicaoWhatsApp"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/automacao": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar regras de automação */
        get: operations["obterAutomacaoWhatsApp"];
        /** Configurar regras de automação */
        put: operations["configurarAutomacaoWhatsApp"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/consentimento/{alunoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                alunoId: number;
            };
            cookie?: never;
        };
        /** Consultar consentimento do aluno */
        get: operations["obterConsentimentoWhatsApp"];
        /** Registrar autorização ou revogação explícita */
        put: operations["registrarConsentimentoWhatsApp"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/automacao/envios": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar histórico de automações */
        get: operations["listarEnviosAutomacaoWhatsApp"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/automacao/executar": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Processar uma rodada da academia */
        post: operations["executarAutomacaoWhatsApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/automacao/previa": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Contar mensagens elegíveis agora sem enfileirar nem enviar */
        get: operations["consultarPreviaAutomacao"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/notificacoes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /**
         * Consultar a caixa própria
         * @description Os totais refletem todos os avisos que atendem aos filtros, antes da paginação.
         */
        get: operations["listarNotificacoes"];
        /** Marcar toda a caixa própria como lida */
        put: operations["lerTodasNotificacoes"];
        /** Enviar aos membros ativos com chave de repetição por autor */
        post: operations["criarComunicado"];
        /** Limpar a caixa própria */
        delete: operations["limparTodasNotificacoes"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/notificacoes/{notificacaoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notificacaoId: number;
            };
            cookie?: never;
        };
        get?: never;
        /** Marcar aviso próprio como lido */
        put: operations["lerNotificacao"];
        post?: never;
        /** Limpar aviso próprio */
        delete: operations["limparNotificacao"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/dispositivos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        /** Registrar dispositivo na conta atual */
        put: operations["registrarDispositivo"];
        post?: never;
        /** Desativar dispositivo próprio */
        delete: operations["removerDispositivo"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunicados": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar histórico administrativo */
        get: operations["listarComunicados"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunicados/{notificacaoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notificacaoId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Cancelar comunicado manual */
        delete: operations["cancelarComunicado"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Criar um espaço com liberação manual para a conta e o tipo selecionado */
        post: operations["criarAcademia"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar a academia selecionada */
        get: operations["consultarAcademia"];
        /** Substituir os dados da academia como administrador */
        put: operations["atualizarAcademia"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar alunos como integrante da equipe */
        get: operations["listarAlunos"];
        put?: never;
        /** Cadastrar aluno como administrador ou recepção */
        post: operations["cadastrarAluno"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/convites": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Emitir convite único pela administração ou recepção
         * @description O novo convite substitui o anterior. Não registrar o token em logs.
         */
        post: operations["emitirConvite"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/convites/aceitar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Vincular o cadastro à conta autenticada */
        post: operations["aceitarConvite"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinadores": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar treinadores com dados de contato restritos à equipe */
        get: operations["listarTreinadores"];
        put?: never;
        /**
         * Cadastrar treinador como administrador
         * @description Se informado, usuarioId precisa ter vínculo ativo na academia.
         */
        post: operations["cadastrarTreinador"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/exercicios": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar o catálogo da academia */
        get: operations["listarExercicios"];
        put?: never;
        /** Criar exercício como administrador ou treinador */
        post: operations["criarExercicio"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Consultar aluno como titular ou equipe */
        get: operations["consultarAluno"];
        /** Substituir os dados do aluno */
        put: operations["atualizarAluno"];
        post?: never;
        /** Inativar o aluno preservando o histórico */
        delete: operations["inativarAluno"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinadores/{treinadorId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinadorId: components["parameters"]["treinadorId"];
            };
            cookie?: never;
        };
        /** Consultar treinador */
        get: operations["consultarTreinador"];
        /** Substituir o perfil do treinador */
        put: operations["atualizarTreinador"];
        post?: never;
        /** Inativar treinador preservando o vínculo */
        delete: operations["inativarTreinador"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/exercicios/{exercicioId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                exercicioId: components["parameters"]["exercicioId"];
            };
            cookie?: never;
        };
        /** Consultar exercício */
        get: operations["consultarExercicio"];
        /** Substituir os dados do exercício */
        put: operations["atualizarExercicio"];
        post?: never;
        /** Arquivar exercício preservando o histórico */
        delete: operations["arquivarExercicio"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/especialidades": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar especialidades dos treinadores da academia como administrador */
        get: operations["listarEspecialidades"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/capa": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        /** Alterar a capa da academia ou restaurar a imagem padrão como administrador */
        put: operations["atualizarCapaAcademia"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/caixa": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get: operations["consultarCaixa"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/despesas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get: operations["listarDespesas"];
        put?: never;
        post: operations["criarDespesa"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/despesas/{despesaId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                despesaId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["cancelarDespesa"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/central/alunos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar a carteira de alunos permitida e os retornos */
        get: operations["carteiraCentral"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/central/auditoria": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar ações da equipe no mês local */
        get: operations["auditoriaCentral"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/central/relatorios": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar indicadores do mês por unidade autorizada */
        get: operations["relatorioCentral"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/central/redes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar redes particulares e unidades administradas */
        get: operations["redesCentral"];
        put?: never;
        /** Agrupar unidades para consolidação */
        post: operations["criarRedeCentral"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/central/redes/{redeId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                redeId: number;
            };
            cookie?: never;
        };
        get?: never;
        /** Alterar o agrupamento de unidades */
        put: operations["alterarRedeCentral"];
        post?: never;
        /** Desfazer o agrupamento sem excluir unidades */
        delete: operations["removerRedeCentral"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/planos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar planos da academia */
        get: operations["listarPlanos"];
        put?: never;
        /** Criar plano como administrador */
        post: operations["criarPlano"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/assinaturas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Fixar o valor e a duração do plano para o aluno
         * @description Acesso de administrador ou recepção. A data é civil no fuso da academia.
         */
        post: operations["criarAssinatura"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/assinaturas/{assinaturaId}/mensalidades": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Gerar mensalidade pela administração ou recepção
         * @description Usa o dia de início da assinatura ou o último dia do mês, se for anterior.
         */
        post: operations["gerarMensalidade"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/mensalidades": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Consultar cobranças como titular, administrador ou recepção */
        get: operations["listarMensalidades"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/mensalidades/{mensalidadeId}/pagamentos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                mensalidadeId: components["parameters"]["mensalidadeId"];
            };
            cookie?: never;
        };
        /** Consultar pagamentos e estornos como titular ou equipe financeira */
        get: operations["listarPagamentos"];
        put?: never;
        /**
         * Registrar baixa manual integral pela equipe financeira
         * @description Administração ou recepção. Não executa uma transação externa.
         */
        post: operations["registrarBaixa"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/pagamentos/{pagamentoId}/estorno": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                pagamentoId: components["parameters"]["pagamentoId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Estornar uma baixa manual como administrador */
        post: operations["estornarPagamento"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/planos/{planoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                planoId: components["parameters"]["planoId"];
            };
            cookie?: never;
        };
        /** Consultar plano */
        get: operations["consultarPlano"];
        /** Substituir dados do plano como administrador */
        put: operations["atualizarPlano"];
        post?: never;
        /** Desativar plano como administrador */
        delete: operations["desativarPlano"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/assinaturas/{assinaturaId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Cancelar as próximas competências após encerrar a autorização de débito */
        delete: operations["cancelarAssinatura"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/assinaturas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Consultar histórico do titular ou da equipe financeira */
        get: operations["listarAssinaturas"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/mensalidades/gerar": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Gerar mensalidades da academia por competência */
        post: operations["gerarMensalidadesLote"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/fiscal/configuracao": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar a configuração fiscal do espaço */
        get: operations["consultarConfiguracaoFiscal"];
        /** Ativar ou desativar a emissão e selecionar planos */
        put: operations["salvarConfiguracaoFiscal"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/fiscal/notas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar notas fiscais do espaço */
        get: operations["listarNotasFiscais"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/fiscal/notas/{notaId}/reprocessar": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notaId: components["parameters"]["notaId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Consultar ou retomar a nota com segurança
         * @description Resultados incertos são consultados antes de reenviar. Notas emitidas e bloqueadas permanecem inalteradas.
         */
        post: operations["reprocessarNotaFiscal"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/fiscal/emissor": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        /** Cadastrar ou renovar A1 no ambiente permitido pelo servidor, sem ativar a emissão */
        put: operations["cadastrarEmissorFiscal"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/fiscal/notas/{notaId}/xml": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notaId: components["parameters"]["notaId"];
            };
            cookie?: never;
        };
        /** Recuperar o XML da NFS-e autorizada sem retransmitir a declaração */
        get: operations["baixarXMLNotaFiscal"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/historico/alunos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Buscar alunos autorizados para histórico */
        get: operations["listarAlunosHistorico"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/historico": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Consultar avaliações e triagens consentidas */
        get: operations["consultarHistoricoAluno"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/configuracao": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /**
         * Consultar as opções de geração do espaço
         * @description Disponível à equipe ativa. A cota diária é calculada em UTC.
         */
        get: operations["consultarConfiguracaoIA"];
        /**
         * Definir o provedor e as opções de geração
         * @description Exige administrador. A liberação gradual de respostas é controlada pelo servidor.
         */
        put: operations["alterarConfiguracaoIA"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/produtos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar produtos e saldos */
        get: operations["listarProdutosLoja"];
        put?: never;
        /** Cadastrar produto */
        post: operations["criarProdutoLoja"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/produtos/{produtoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                produtoId: number;
            };
            cookie?: never;
        };
        get?: never;
        /** Alterar nome e preço */
        put: operations["alterarProdutoLoja"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/produtos/{produtoId}/movimentacoes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                produtoId: number;
            };
            cookie?: never;
        };
        /** Listar movimentações */
        get: operations["listarMovimentosLoja"];
        put?: never;
        /** Registrar ajuste de estoque */
        post: operations["ajustarEstoqueLoja"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/vendas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar vendas */
        get: operations["listarVendasLoja"];
        put?: never;
        /** Registrar venda de produto */
        post: operations["registrarVendaLoja"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/vendas/{vendaId}/estorno": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                vendaId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Estornar venda e repor estoque */
        post: operations["estornarVendaLoja"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comissoes/configuracao": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar percentuais de comissão */
        get: operations["consultarConfiguracaoComissoesLoja"];
        /** Configurar percentuais de comissão */
        put: operations["configurarComissoesLoja"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comissoes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar comissões e totais por pessoa */
        get: operations["listarComissoesLoja"];
        put?: never;
        /** Atribuir comissão a recebimento existente */
        post: operations["atribuirComissoesLoja"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comissoes/{comissaoId}/acerto": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                comissaoId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Confirmar acerto interno */
        post: operations["acertarComissaoLoja"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/recebimentos-comissionaveis": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar pagamentos ativos de mensalidades */
        get: operations["listarRecebimentosComissionaveis"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/matriculas/regras": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar as regras de matrícula da unidade */
        get: operations["consultarRegrasMatricula"];
        /** Configurar permissões e limites de matrícula */
        put: operations["salvarRegrasMatricula"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/assinaturas/{assinaturaId}/movimentos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        /** Listar as alterações desta matrícula */
        get: operations["historicoMatricula"];
        put?: never;
        /** Confirmar a alteração da matrícula com a revisão da prévia */
        post: operations["alterarMatricula"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/assinaturas/{assinaturaId}/movimentos/previsao": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Revisar o efeito sobre a vigência e os vencimentos */
        post: operations["preverMatricula"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/mercadopago": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar disponibilidade e conexão como administrador */
        get: operations["consultarMercadoPago"];
        put?: never;
        post?: never;
        /** Desconectar a conta como administrador */
        delete: operations["desconectarMercadoPago"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/mercadopago/conectar": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Iniciar autorização do vendedor */
        post: operations["autorizarMercadoPago"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/mercadopago/callback": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Concluir autorização pelo painel */
        post: operations["concluirMercadoPago"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/mensalidades/{mensalidadeId}/checkout": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                mensalidadeId: components["parameters"]["mensalidadeId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Obter checkout da mensalidade própria ou pela equipe autorizada */
        post: operations["checkoutMercadoPago"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mercadopago/webhook": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Receber notificação autenticada por HMAC e consultar o provedor */
        post: operations["notificarMercadoPago"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/assinaturas/{assinaturaId}/recorrencia": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        /** Consultar a recorrência da assinatura */
        get: operations["consultarRecorrenciaMercadoPago"];
        put?: never;
        /** Iniciar autorização mensal pelo titular ou administrador */
        post: operations["iniciarRecorrenciaMercadoPago"];
        /** Cancelar a recorrência no provedor */
        delete: operations["cancelarRecorrenciaMercadoPago"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/ia/treinos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Sugerir uma prescrição editável para revisão humana
         * @description Exige administrador ou treinador ativo. Com alunoId, o aluno deve estar ativo e pertencer ao espaço, e o treinador deve ser o responsável. Para ficha concluída, informe a versão e os parâmetros da ficha. Restrições exigem revisão e exercícios selecionados. A sugestão não é gravada. A seleção usa somente exercícios ativos do catálogo MoveKit do espaço. A cota é compartilhada com outras gerações de IA.
         */
        post: operations["sugerirTreinoIA"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/respostas-rapidas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get: operations["listarRespostasRapidas"];
        put?: never;
        post: operations["criarRespostaRapida"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/respostas-rapidas/{respostaId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                respostaId: number;
            };
            cookie?: never;
        };
        get?: never;
        put: operations["alterarRespostaRapida"];
        post?: never;
        delete: operations["excluirRespostaRapida"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/conversas/{conversaId}/ia/resposta": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                conversaId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Gera um rascunho para revisão humana. Não envia nem salva mensagens. */
        post: operations["sugerirRespostaWhatsApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/perfil": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar o perfil próprio e suas preferências */
        get: operations["obterPerfilSocial"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Alterar parcialmente o perfil próprio; fotoId nulo remove a foto. Contato exige cadastro de aluno vinculado. */
        patch: operations["alterarPerfilSocial"];
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/publicacoes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar publicações visíveis da academia, paginadas a partir de zero */
        get: operations["listarPublicacoes"];
        put?: never;
        /**
         * Publicar na comunidade da academia
         * @description Administrador ou treinador pode publicar texto ou mídia e notificar seguidores. Aluno ativo com perfil público deve enviar uma imagem própria e pode incluir legenda de até 1.000 caracteres, sem disparar avisos. Sem nome no perfil, retorna 409 com perfil_sem_nome.
         */
        post: operations["criarPublicacao"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/publicacoes/{publicacaoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        /** Abrir uma publicação visível da academia */
        get: operations["obterPublicacao"];
        put?: never;
        post?: never;
        /** Excluir publicação como autor ou administrador */
        delete: operations["excluirPublicacao"];
        options?: never;
        head?: never;
        /** Substituir texto e mídia em até cinco minutos, como autor ou administrador */
        patch: operations["editarPublicacao"];
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/publicacoes/{publicacaoId}/curtida": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        get?: never;
        /** Adicionar curtida própria de forma idempotente */
        put: operations["curtirPublicacao"];
        post?: never;
        /** Remover curtida própria de forma idempotente */
        delete: operations["descurtirPublicacao"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/treinadores": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar treinadores ativos com perfil visível */
        get: operations["listarTreinadoresDestaque"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/treinadores/{treinadorId}/seguimento": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinadorId: components["parameters"]["treinadorId"];
            };
            cookie?: never;
        };
        get?: never;
        /** Seguir treinador de forma idempotente */
        put: operations["seguirTreinador"];
        post?: never;
        /** Deixar de seguir treinador de forma idempotente */
        delete: operations["deixarSeguirTreinador"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/metricas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Consultar histórico privado do titular ou treinador responsável */
        get: operations["listarMetricas"];
        put?: never;
        /** Registrar medida do aluno como treinador responsável */
        post: operations["registrarMetrica"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/avaliacoes-fisicas": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Consultar histórico privado do titular ou treinador responsável */
        get: operations["listarAvaliacoesFisicas"];
        put?: never;
        /** Registrar avaliação física como treinador responsável */
        post: operations["registrarAvaliacaoFisica"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/publicacoes/{publicacaoId}/denuncia": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        get?: never;
        /** Denunciar e ocultar a publicação para o leitor */
        put: operations["denunciarPublicacao"];
        post?: never;
        /** Encerrar as denúncias pendentes da publicação como administrador */
        delete: operations["revisarDenuncias"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/bloqueios/{usuarioId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                usuarioId: components["parameters"]["usuarioId"];
            };
            cookie?: never;
        };
        get?: never;
        /** Bloquear contato na comunidade desta academia */
        put: operations["bloquearAutor"];
        post?: never;
        /** Desbloquear autor na comunidade */
        delete: operations["desbloquearAutor"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/bloqueios": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar os autores bloqueados pelo próprio usuário */
        get: operations["listarBloqueiosSociais"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/publicacoes/{publicacaoId}/comentarios": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        /** Listar os comentários visíveis do mais recente para o mais antigo */
        get: operations["listarComentarios"];
        put?: never;
        /** Comentar uma vez por chave e avisar o autor da publicação */
        post: operations["criarComentario"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/publicacoes/{publicacaoId}/comentarios/{comentarioId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
                /** @description Identificador do comentário na publicação. */
                comentarioId: components["parameters"]["comentarioId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Excluir como autor do comentário, responsável pela publicação ou administrador */
        delete: operations["excluirComentario"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/comunidade/publicacoes/{publicacaoId}/comentarios/{comentarioId}/denuncia": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
                /** @description Identificador do comentário na publicação. */
                comentarioId: components["parameters"]["comentarioId"];
            };
            cookie?: never;
        };
        get?: never;
        /** Denunciar e ocultar o comentário para o leitor */
        put: operations["denunciarComentario"];
        post?: never;
        /** Manter o comentário e encerrar suas denúncias pendentes como administrador */
        delete: operations["revisarDenunciaComentario"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/modelos-treino": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar modelos ativos pela equipe */
        get: operations["listarModelosTreino"];
        put?: never;
        /**
         * Criar modelo como treinador ou administrador
         * @description Cada exercício pode aparecer uma vez por modelo.
         */
        post: operations["criarModeloTreino"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/modelos-treino/{modeloId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                modeloId: components["parameters"]["modeloId"];
            };
            cookie?: never;
        };
        /** Consultar modelo e sua prescrição */
        get: operations["consultarModeloTreino"];
        /**
         * Atualizar modelo sem alterar treinos já atribuídos
         * @description Requer treinador ou administrador.
         */
        put: operations["editarModeloTreino"];
        post?: never;
        /** Arquivar modelo sem alterar treinos atribuídos */
        delete: operations["arquivarModeloTreino"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Atribuir cópia de um modelo como administrador ou treinador */
        post: operations["atribuirTreino"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinos/{treinoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinoId: components["parameters"]["treinoId"];
            };
            cookie?: never;
        };
        /** Consultar treino como titular, treinador ou administrador */
        get: operations["consultarTreino"];
        /** Editar prescrição sem remover séries registradas */
        put: operations["editarTreino"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/treinos": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Listar treinos como titular, treinador ou administrador */
        get: operations["listarTreinos"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinos/{treinoId}/series": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinoId: components["parameters"]["treinoId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Registrar uma série como titular, treinador ou administrador
         * @description O exercício deve fazer parte do treino e o número da série deve estar na prescrição. Repetição gera conflito.
         */
        post: operations["registrarSerie"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/avaliacoes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reservar horário de avaliação pela equipe
         * @description Administração, recepção ou o próprio treinador. Não permite avaliações simultâneas do mesmo treinador.
         */
        post: operations["agendarAvaliacao"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/avaliacoes": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Consultar avaliações como titular ou equipe, inclusive canceladas */
        get: operations["listarAvaliacoes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/avaliacoes/{avaliacaoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                avaliacaoId: components["parameters"]["avaliacaoId"];
            };
            cookie?: never;
        };
        get?: never;
        /** Reagendar avaliação sem perder a reserva anterior em conflito */
        put: operations["reagendarAvaliacao"];
        post?: never;
        /** Liberar horário como administrador, recepção ou próprio treinador */
        delete: operations["cancelarAvaliacao"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/equipamentos-treino": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Listar equipamentos ativos da academia */
        get: operations["listarEquipamentosTreino"];
        put?: never;
        /** Cadastrar equipamento da academia */
        post: operations["criarEquipamentoTreino"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/equipamentos-treino/{equipamentoId}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                equipamentoId: components["parameters"]["EquipamentoTreinoId"];
            };
            cookie?: never;
        };
        get?: never;
        /** Editar equipamento ativo da academia */
        put: operations["atualizarEquipamentoTreino"];
        post?: never;
        /** Arquivar equipamento */
        delete: operations["arquivarEquipamentoTreino"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/treinos/{treinoId}/conclusao": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinoId: components["parameters"]["treinoId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Concluir treino com todas as séries registradas */
        post: operations["concluirTreino"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/equipamentos-treino/catalogo": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar os modelos de equipamento e sua disponibilidade na academia */
        get: operations["catalogoEquipamentos"];
        put?: never;
        /** Cadastrar modelos em lote sem duplicar ou reativar equipamentos */
        post: operations["adicionarEquipamentos"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/triagem": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        /** Consultar a ficha do aluno sob responsabilidade da equipe */
        get: operations["consultarTriagem"];
        put?: never;
        /** Iniciar, responder no balcão ou cancelar a ficha por versão */
        post: operations["atualizarTriagem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/alunos/{alunoId}/treino-individual": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Salvar uma prescrição revisada por ficha concluída */
        post: operations["criarTreinoIndividual"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/triagem": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Consultar ou responder só a pergunta atual pelo link individual de 48 horas */
        post: operations["responderTriagem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/minha-triagem": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        /** Consultar a etapa da triagem do aluno autenticado */
        get: operations["consultarMinhaTriagem"];
        put?: never;
        /** Registrar uma resposta do aluno autenticado no aplicativo */
        post: operations["responderMinhaTriagem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get: operations["consultarWhatsApp"];
        put: operations["conectarWhatsApp"];
        post?: never;
        delete: operations["desconectarWhatsApp"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/conversas/{conversaId}/mensagens": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                conversaId: number;
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["enviarTextoWhatsApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/webhook": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["desafiarWhatsApp"];
        put?: never;
        post: operations["receberWhatsApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/v1/academias/{id}/whatsapp/evolution": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description Cria ou recupera a tentativa do espaço autenticado. Quando disponível, qrCode contém somente uma imagem PNG em base64 e não deve ser registrada. */
        post: operations["parearEvolution"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/whatsapp/evolution/webhook/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description O cabeçalho contém HMAC-SHA256 em base64url sem padding, usando EVOLUTION_WEBHOOK_SECRET. A entrada é o JSON UTF-8 compacto ["treinopp-evolution:v1","<id da academia em decimal>","<instância>"]. A instância e o espaço devem corresponder ao canal ativo. O campo apikey do evento é ignorado. */
        post: operations["receberEvolution"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        Identificador: {
            /** Format: int64 */
            id: number;
        };
        Erro: {
            code: string;
            message: string;
        };
        Vinculo: {
            /** @enum {string} */
            tipo?: "academia" | "personal";
            /** Format: int64 */
            academiaId: number;
            nome: string;
            papeis: ("admin" | "recepcao" | "treinador" | "aluno")[];
            /** Format: int64 */
            alunoId?: number;
            /** Format: int64 */
            treinadorId?: number;
        };
        PedidoExclusao: {
            /** @enum {string} */
            estado: "sem_pedido" | "pendente";
            /** Format: int64 */
            protocolo?: number;
            /** Format: date-time */
            solicitadoEm?: string;
        };
        AcaoExclusao: {
            /** @enum {string} */
            acao: "solicitar" | "cancelar";
            /**
             * Format: int64
             * @description Obrigatório para cancelar. Deve identificar o pedido pendente da conta.
             */
            protocolo?: number;
        };
        Conta: {
            /** @description Tipos de espaço que a conta está autorizada a criar uma vez. */
            liberacoes?: ("academia" | "personal")[];
            /** Format: int64 */
            id: number;
            vinculos: components["schemas"]["Vinculo"][];
            nome?: string;
            /** Format: email */
            email?: string;
        };
        Convite: {
            token: string;
        };
        ConviteEquipe: {
            /** @enum {string} */
            papel: "recepcao" | "treinador";
            /** Format: int64 */
            treinadorId?: number;
        };
        MembroEquipe: {
            /** @description Nome de exibição do perfil nesta academia ou do cadastro ativo de treinador. */
            nome?: string;
            /** Format: int64 */
            usuarioId: number;
            papeis: ("aluno" | "treinador" | "admin" | "recepcao")[];
            /** Format: int64 */
            treinadorId?: number;
        };
        PaginaMembroEquipe: {
            items: components["schemas"]["MembroEquipe"][];
            total: number;
        };
        MinhaReserva: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            aulaId: number;
            nome: string;
            /** Format: date-time */
            inicio: string;
            /** Format: date-time */
            fim: string;
            local: string;
            cancelada: boolean;
            presenca: boolean;
        };
        PaginaMinhaReserva: {
            items: components["schemas"]["MinhaReserva"][];
            total: number;
        };
        AcompanhamentoAluno: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** @enum {string} */
            status: "ativo" | "inativo" | "pendente" | "bloqueado";
            treinadorId: number | null;
            treinadorNome: string | null;
            ultimaAtividade: string | null;
            /** Format: int64 */
            diasSemAtividade: number;
            ultimaAnotacao: string | null;
            proximoRetorno: string | null;
        };
        AcompanhamentoContato: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            autorId: number;
            texto: string;
            retornoEm: string | null;
            /** Format: date-time */
            criadoEm: string;
        };
        AcompanhamentoEntrada: {
            texto: string;
            retornoEm?: string | null;
            chave: string;
        };
        PaginaAcompanhamento: {
            items: components["schemas"]["AcompanhamentoAluno"][];
            /** Format: int64 */
            page: number;
            /** Format: int64 */
            pageSize: number;
            /** Format: int64 */
            total: number;
        };
        HistoricoAcompanhamento: {
            aluno: components["schemas"]["AcompanhamentoAluno"];
            items: components["schemas"]["AcompanhamentoContato"][];
            /** Format: int64 */
            page: number;
            /** Format: int64 */
            pageSize: number;
            /** Format: int64 */
            total: number;
        };
        NovaSerieAulas: {
            aula: components["schemas"]["NovaAula"];
            quantidade: number;
        };
        SerieAulasCriada: {
            /** Format: int64 */
            id: number;
            aulas: number[];
        };
        EntradaEsperaAula: {
            /** Format: int64 */
            alunoId?: number;
        };
        EsperaAula: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            alunoId: number;
            nomeAluno: string;
            ordem: number;
            /** @enum {string} */
            status: "aguardando" | "promovido" | "saiu" | "cancelada";
        };
        PaginaEsperaAula: {
            items: components["schemas"]["EsperaAula"][];
            total: number;
        };
        NovaAula: {
            nome: string;
            /** @enum {string} */
            tipo?: "yoga" | "funcional" | "outro";
            /** @enum {string} */
            status?: "scheduled" | "confirmed";
            /** Format: int64 */
            treinadorId: number;
            /** Format: date-time */
            inicio: string;
            /** Format: date-time */
            fim: string;
            /** Format: int64 */
            capacidade: number;
            local: string;
        };
        Aula: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** @enum {string} */
            tipo: "yoga" | "funcional" | "outro";
            /** @enum {string} */
            status: "scheduled" | "confirmed" | "cancelled" | "in_progress" | "completed";
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            /** Format: int64 */
            treinadorId: number;
            /** Format: date-time */
            inicio: string;
            /** Format: date-time */
            fim: string;
            /** Format: int64 */
            capacidade: number;
            local: string;
            vagas: number;
        };
        PedidoReserva: {
            /** Format: int64 */
            alunoId?: number;
        };
        Reserva: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            alunoId: number;
            nomeAluno: string;
            cancelada: boolean;
            presenca: boolean;
        };
        PaginaAula: {
            items: components["schemas"]["Aula"][];
            total: number;
        };
        PaginaReserva: {
            items: components["schemas"]["Reserva"][];
            total: number;
        };
        HorarioSemanal: {
            diaSemana: number;
            inicioMinuto: number;
            fimMinuto: number;
            duracaoMinutos: number;
            intervaloMinutos: number;
            local: string;
        };
        DisponibilidadeTreinador: {
            fuso: string;
            horarios: components["schemas"]["HorarioSemanal"][];
        };
        PedidoDisponibilidadeTreinador: {
            horarios: components["schemas"]["HorarioSemanal"][];
        };
        HorarioDisponivel: {
            /** Format: date-time */
            inicio: string;
            /** Format: date-time */
            fim: string;
            local: string;
        };
        PaginaHorariosDisponiveis: {
            fuso: string;
            items: components["schemas"]["HorarioDisponivel"][];
            total: number;
        };
        CompromissoTreinador: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            tipo: "aula" | "avaliacao" | "visita";
            /** Format: date-time */
            inicio: string;
            /** Format: date-time */
            fim: string;
            local: string;
            nome?: string;
        };
        PaginaAgendaTreinador: {
            items: components["schemas"]["CompromissoTreinador"][];
            total: number;
        };
        PerfilAgenteIA: {
            nome: string;
            instrucoes: string;
            fontes: components["schemas"]["SelecaoFontesIA"];
            conhecimento?: string;
        };
        AgenteIA: {
            /** Format: uuid */
            id: string;
            versao: number;
            perfil: components["schemas"]["PerfilAgenteIA"];
        };
        EntradaAgenteIA: {
            versao: number;
            perfil: components["schemas"]["PerfilAgenteIA"];
        };
        OrdemIA: {
            titulo: string;
            pedido: string;
            agente: components["schemas"]["PerfilAgenteIA"];
        };
        EntregaIA: {
            texto: string;
            ajuste: string;
            /** Format: date-time */
            criadaEm: string;
            fontes: components["schemas"]["ItensFontesIA"];
        };
        TarefaIA: {
            /** Format: uuid */
            id: string;
            versao: number;
            /** @enum {string} */
            estado: "pendente" | "fila" | "gerando" | "revisar" | "concluida" | "falha" | "arquivada";
            /** Format: date-time */
            atualizadaEm: string;
            trabalho: {
                titulo: string;
                pedido: string;
                agente: components["schemas"]["PerfilAgenteIA"];
                ajuste: string;
                falha: string;
                entregas: components["schemas"]["EntregaIA"][];
            };
        };
        MesaIA: {
            agentes: components["schemas"]["AgenteIA"][];
            tarefas: components["schemas"]["TarefaIA"][];
            aulasHoje: number;
            planosAtivos: number;
        };
        EntradaTarefaIA: {
            ordem: components["schemas"]["OrdemIA"];
            executar: boolean;
        };
        MudancaTarefaIA: {
            versao: number;
            /** @enum {string} */
            acao: "editar" | "executar" | "retirar" | "ajustar" | "concluir" | "reabrir" | "arquivar";
            texto?: string;
            ordem?: components["schemas"]["OrdemIA"];
        };
        AssistenteIA: {
            /** @enum {string} */
            provedor: "openai" | "anthropic";
            respostasHabilitadas: boolean;
            treinosHabilitados: boolean;
            provedoresDisponiveis: ("openai" | "anthropic")[];
            cotaRestante: number;
            /** @description Gerações contabilizadas no dia UTC. */
            consumoDiario: number;
            limiteDiario: number;
            /** @description O espaço participa da liberação gradual, independentemente da ativação e das credenciais. */
            respostasElegiveis: boolean;
            respostasLiberadas: boolean;
            chat: boolean;
            aoAbrir: boolean;
            /** @enum {string} */
            tom: "acolhedor" | "direto" | "formal";
            instrucoes: string;
            cofre: boolean;
            conexoes: {
                /** @enum {string} */
                provedor: "openai" | "anthropic";
                /** @enum {string} */
                origem: "ausente" | "servidor" | "academia" | "bloqueada";
                modelo: string;
            }[];
        };
        EntradaAssistenteIA: {
            /** @enum {string} */
            provedor: "openai" | "anthropic";
            respostasHabilitadas: boolean;
            treinosHabilitados: boolean;
            chat: boolean;
            aoAbrir: boolean;
            /** @enum {string} */
            tom: "acolhedor" | "direto" | "formal";
            instrucoes: string;
            credencial?: {
                modelo: string;
                chave: string;
            };
            removerCredencial?: boolean;
        };
        EntradaChatIA: {
            pedido: string;
            fontes?: components["schemas"]["SelecaoFontesIA"];
            historico?: {
                pedido: string;
                resposta: string;
            }[];
            /** @description Perfil escolhido para este pedido. Informe as fontes no perfil ou no chat, nunca nos dois. */
            agente?: components["schemas"]["PerfilAgenteIA"];
        };
        RespostaChatIA: {
            resposta: string;
            fontes: components["schemas"]["ItensFontesIA"];
        };
        /** @enum {string} */
        FonteIA: "planos" | "aulas" | "exercicios" | "modelos" | "equipamentos" | "especialidades" | "espacos" | "frequencia" | "treinos" | "produtos" | "biblioteca";
        SelecaoFontesIA: components["schemas"]["FonteIA"][];
        ItensFontesIA: {
            fonte: components["schemas"]["FonteIA"];
            itens: string[];
        }[];
        ConsultaFontesIA: {
            fontes: components["schemas"]["SelecaoFontesIA"];
            pedido?: string;
        };
        PreviaFontesIA: {
            fontes: components["schemas"]["ItensFontesIA"];
        };
        EntradaMaterialIA: {
            versao: number;
            /** @enum {string} */
            tipo: "metodo" | "duvida" | "exemplo" | "protocolo" | "pdf" | "video" | "documento";
            titulo: string;
            texto: string;
            atendimento: boolean;
            videoId?: number;
        };
        MaterialIA: {
            /** Format: uuid */
            id: string;
            versao: number;
            /** @enum {string} */
            tipo: "metodo" | "duvida" | "exemplo" | "protocolo" | "pdf" | "video" | "documento";
            titulo: string;
            texto: string;
            atendimento: boolean;
            videoId?: number;
        };
        BibliotecaIA: {
            materiais: components["schemas"]["MaterialIA"][];
        };
        VersaoMaterialIA: {
            versao: number;
        };
        RegrasCanalIA: {
            /** @enum {string} */
            recepcao: "humano" | "revisar" | "automatico";
            /** @enum {string} */
            treino: "humano" | "revisar" | "automatico";
            /** @enum {string} */
            agenda: "humano" | "revisar" | "automatico";
            /** @enum {string} */
            acompanhamento: "humano" | "revisar" | "automatico";
            /** @enum {string} */
            retencao: "humano" | "revisar";
            dias: number;
            memoria: boolean;
            rascunhos: boolean;
        };
        AssistenteCanalIA: {
            ativo: boolean;
            versao: number;
            agente: string;
            regras: components["schemas"]["RegrasCanalIA"];
        };
        AcaoCanalIA: {
            id: number;
            conversaId: number;
            alunoId?: number;
            nome: string;
            /** @enum {string} */
            estado: "revisar" | "humano" | "enviada" | "resolvida" | "falha";
            categoria: string;
            titulo: string;
            resposta: string;
            /** Format: date-time */
            quando: string;
            memoria: string;
            podeEnviar: boolean;
            confirmacao: boolean;
        };
        VisitaCanalIA: {
            id: number;
            conversaId: number;
            /** Format: date-time */
            inicio: string;
            local: string;
        };
        PainelCanalIA: {
            configuracao: components["schemas"]["AssistenteCanalIA"];
            acoes: components["schemas"]["AcaoCanalIA"][];
            visitas: components["schemas"]["VisitaCanalIA"][];
            conectado: boolean;
            pendentes: number;
            enviadas: number;
            contatos: number;
        };
        DecisaoCanalIA: {
            /** @enum {string} */
            acao: "resolver" | "aprovar" | "esquecer";
            texto?: string;
        };
        DuracaoTreinoIA: {
            minutos: number;
            /** Format: date-time */
            atualizadoEm: string;
        };
        PrioridadeIA: {
            alunoId: number;
            nome: string;
            /** @enum {string} */
            motivo: "avaliacao" | "conclusao" | "ausencia" | "triagem";
            dias: number;
            /** Format: date-time */
            horario?: string;
        };
        ResumoDiaIA: {
            aulas: number;
            avaliacoes: number;
            ausentes: number;
            concluidos: number;
            dias: number;
            prioridades: components["schemas"]["PrioridadeIA"][];
        };
        ConversaAtendimentoWhatsApp: {
            id: number;
            alunoId: number | null;
            alunoNome: string | null;
            telefone: string;
            responsavelId: number | null;
            responsavelNome: string | null;
            /** @enum {string} */
            provedor: "oficial" | "evolution";
            ultimaEntrada: string | null;
            ultimaMensagem: string | null;
            resumo: string | null;
            /** @enum {string} */
            estado: "aberta" | "encerrada";
            bloqueio: ("encerrada" | "desconectado" | "contato_alterado" | "opt_out" | "janela") | null;
        };
        MensagemAtendimentoWhatsApp: {
            id: number;
            /** @enum {string} */
            direcao: "entrada" | "saida";
            /** @enum {string} */
            tipo: "texto" | "imagem" | "audio" | "video" | "documento" | "outro" | "template";
            conteudo: string;
            autorId: number | null;
            autorNome: string | null;
            /** Format: date-time */
            ocorridaEm: string;
            /** @enum {string} */
            estado: "recebida" | "reservada" | "incerta" | "enviada" | "entregue" | "lida" | "falha";
        };
        AtendenteWhatsApp: {
            usuarioId: number;
            nome: string;
            treinadorId: number | null;
            disponivel: boolean;
            carga: number;
        };
        PaginaConversasWhatsApp: {
            items: components["schemas"]["ConversaAtendimentoWhatsApp"][];
            total: number;
        };
        PaginaMensagensAtendimentoWhatsApp: {
            items: components["schemas"]["MensagemAtendimentoWhatsApp"][];
            total: number;
        };
        DetalheConversaWhatsApp: {
            conversa: components["schemas"]["ConversaAtendimentoWhatsApp"];
            mensagens: components["schemas"]["PaginaMensagensAtendimentoWhatsApp"];
        };
        EquipeAtendimentoWhatsApp: {
            items: components["schemas"]["AtendenteWhatsApp"][];
        };
        DisponibilidadeAtendimentoWhatsApp: {
            disponivel: boolean;
        };
        DistribuicaoAtendimentoWhatsApp: {
            /** @enum {string} */
            modo: "manual" | "menor_carga" | "treinador";
        };
        AcaoAtendimentoWhatsApp: {
            /** @enum {string} */
            acao: "assumir" | "transferir" | "enfileirar" | "encerrar" | "reabrir";
            /** @enum {string} */
            estadoEsperado: "aberta" | "encerrada";
            responsavelEsperadoId: number | null;
            responsavelId?: number;
        };
        RegraAutomacaoWhatsApp: {
            ativa: boolean;
            dias: number;
            horario: string;
            /** @description Marcadores permitidos: {nome} e {dias} para inatividade, {nome} e {vencimento} para cobranças. */
            texto: string;
            /** @description Nome do template aprovado na Cloud. Parâmetros fixos: nome e dias configurados ou nome e vencimento ISO. */
            templateNome: string;
            templateIdioma: string;
        };
        ConfiguracaoAutomacaoWhatsApp: {
            inatividade: components["schemas"]["RegraAutomacaoWhatsApp"];
            vencimento: components["schemas"]["RegraAutomacaoWhatsApp"];
            atraso: components["schemas"]["RegraAutomacaoWhatsApp"];
        };
        EntradaConsentimentoWhatsApp: {
            autorizado: boolean;
            comprovante: string;
            /** @enum {string} */
            canal: "presencial" | "site" | "aplicativo" | "whatsapp" | "outro";
            telefone: string;
        };
        ConsentimentoWhatsApp: {
            /** Format: int64 */
            alunoId: number;
            autorizado: boolean;
            comprovante: string | null;
            /** @enum {string|null} */
            canal: "presencial" | "site" | "aplicativo" | "whatsapp" | "outro" | null;
            telefone: string | null;
            /** Format: date-time */
            registradoEm: string | null;
            /** Format: int64 */
            autorId: number | null;
        };
        EnvioAutomacaoWhatsApp: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            alunoId: number;
            /** Format: int64 */
            canalId: number;
            /** @enum {string} */
            motivo: "inatividade" | "vencimento" | "atraso";
            fato: string;
            /** @enum {string} */
            situacao: "pendente" | "enviada" | "falha" | "incerta" | "cancelada";
            /** Format: int64 */
            mensagemId: number | null;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
        };
        PaginaEnviosAutomacaoWhatsApp: {
            items: components["schemas"]["EnvioAutomacaoWhatsApp"][];
            total: number;
        };
        ResultadoAutomacaoWhatsApp: {
            processados: number;
        };
        PreviaAutomacao: {
            inatividade: number;
            vencimento: number;
            atraso: number;
        };
        NovoComunicado: {
            titulo: string;
            mensagem: string;
            /** @enum {string} */
            tipo: "info" | "warning" | "success" | "error";
        };
        Aviso: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            tipo: "info" | "warning" | "success" | "error";
            titulo: string;
            mensagem: string;
            lida: boolean;
            /** Format: date-time */
            criadoEm: string;
            /**
             * Format: int64
             * @description Publicação da academia que recebeu a curtida ou o comentário.
             */
            publicacaoId?: number;
        };
        Comunicado: {
            /** Format: int64 */
            id: number;
            titulo: string;
            mensagem: string;
            /** @enum {string} */
            tipo: "info" | "warning" | "success" | "error";
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            canceladoEm: string | null;
        };
        DispositivoAviso: {
            token: string;
        };
        PaginaAvisos: {
            naoLidas: number;
            porTipo: {
                info: number;
                success: number;
                warning: number;
                error: number;
            };
            items: components["schemas"]["Aviso"][];
            total: number;
        };
        PaginaComunicados: {
            items: components["schemas"]["Comunicado"][];
            total: number;
        };
        IdComunicado: {
            /** Format: int64 */
            id: number;
        };
        AcademiaEdicao: {
            nome: string;
            fuso?: string;
            telefone?: string;
            endereco?: components["schemas"]["EnderecoCadastro"];
            latitude?: number;
            longitude?: number;
        };
        NovaAcademia: {
            /** @enum {string} */
            tipo?: "academia" | "personal";
            /** Format: email */
            emailProfissional?: string;
            nome: string;
            fuso?: string;
            telefone?: string;
            endereco?: components["schemas"]["EnderecoCadastro"];
            latitude?: number;
            longitude?: number;
        };
        Academia: {
            /** @enum {string} */
            tipo?: "academia" | "personal";
            /** Format: int64 */
            id: number;
            nome: string;
            fuso: string;
            telefone?: string;
            endereco?: components["schemas"]["EnderecoCadastro"];
            latitude?: number;
            longitude?: number;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            /** Format: int64 */
            capaId?: number;
        };
        NovoAluno: {
            nome: string;
            /** Format: email */
            email: string;
            telefone: string;
            /** Format: date */
            dataNascimento: string;
            cpf?: string;
            endereco?: components["schemas"]["EnderecoCadastro"];
            /** Format: int64 */
            treinadorId?: number;
            /** @enum {string} */
            status?: "ativo" | "inativo" | "pendente" | "bloqueado";
            maxReservas?: number;
            /**
             * Format: int64
             * @description Imagem própria enviada na academia. No PUT, a ausência preserva a foto e null remove.
             */
            fotoId?: number | null;
        };
        Aluno: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: email */
            email: string;
            telefone: string;
            /** Format: date */
            dataNascimento: string;
            cpf?: string;
            endereco?: components["schemas"]["EnderecoCadastro"];
            /** Format: int64 */
            treinadorId?: number;
            /** @enum {string} */
            status: "ativo" | "inativo" | "pendente" | "bloqueado";
            maxReservas: number;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            /**
             * Format: int64
             * @description Disponível apenas para administração e recepção.
             */
            fotoId?: number;
        };
        NovoTreinador: {
            nome: string;
            /** Format: email */
            email: string;
            telefone?: string;
            /** Format: date */
            dataNascimento?: string;
            cpf?: string;
            endereco?: components["schemas"]["EnderecoCadastro"];
            /** @enum {string} */
            status?: "ativo" | "inativo" | "ferias" | "afastado";
            foto?: string;
            especialidades?: string[];
            biografia?: string;
            certificacoes?: string[];
            /** Format: int64 */
            usuarioId?: number;
            /**
             * Format: int64
             * @description Para exibir a foto na agenda dos alunos, indique o mesmo arquivo de fotoId. Por padrão a foto fica privada.
             */
            fotoAgendaId?: number | null;
            /**
             * Format: int64
             * @description Imagem própria enviada na academia. No PUT, a ausência preserva a foto e null remove.
             */
            fotoId?: number | null;
        };
        Treinador: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: email */
            email?: string;
            telefone?: string;
            /** Format: date */
            dataNascimento?: string;
            cpf?: string;
            endereco?: components["schemas"]["EnderecoCadastro"];
            /** @enum {string} */
            status: "ativo" | "inativo" | "ferias" | "afastado";
            foto?: string;
            especialidades?: string[];
            biografia?: string;
            certificacoes?: string[];
            /** Format: int64 */
            usuarioId?: number;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            /** @description Dias habituais de avaliação no fuso da academia, de domingo (0) a sábado (6). Consulte horários disponíveis para saber as vagas. */
            diasAvaliacao?: number[];
            /**
             * Format: int64
             * @description Retrato autorizado para a agenda da academia. Alunos só recebem o campo para treinadores ativos.
             */
            fotoAgendaId?: number;
            /**
             * Format: int64
             * @description Imagem privada visível à equipe e ao próprio treinador.
             */
            fotoId?: number;
        };
        NovoExercicio: {
            nome: string;
            descricao?: string;
            /** Format: int64 */
            videoId?: number;
        };
        Exercicio: {
            /** Format: int64 */
            id: number;
            nome: string;
            descricao?: string;
            /** Format: date-time */
            arquivadoEm?: string;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            movekit?: components["schemas"]["FichaMoveKit"];
            /** Format: int64 */
            videoId?: number;
        };
        PaginaAluno: {
            items: components["schemas"]["Aluno"][];
            total: number;
        };
        PaginaTreinador: {
            items: components["schemas"]["Treinador"][];
            total: number;
        };
        PaginaExercicio: {
            items: components["schemas"]["Exercicio"][];
            total: number;
        };
        EnderecoCadastro: {
            logradouro?: string;
            numero?: string;
            complemento?: string;
            bairro?: string;
            cidade?: string;
            estado?: string;
            cep?: string;
        };
        EditarTreinador: {
            nome: string;
            /** Format: email */
            email: string;
            telefone?: string;
            /** Format: date */
            dataNascimento?: string;
            cpf?: string;
            endereco?: components["schemas"]["EnderecoCadastro"];
            /** @enum {string} */
            status?: "ativo" | "inativo" | "ferias" | "afastado";
            foto?: string;
            especialidades?: string[];
            biografia?: string;
            certificacoes?: string[];
            /**
             * Format: int64
             * @description Autorize a foto atual para a agenda pelo ID ou use null para revogar. Ao omitir, a autorização só é preservada se a foto não mudar.
             */
            fotoAgendaId?: number | null;
            /**
             * Format: int64
             * @description Imagem própria enviada na academia. No PUT, a ausência preserva a foto e null remove.
             */
            fotoId?: number | null;
        };
        /** @description Dados adaptados de MoveKit (https://movekit.com), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). */
        FichaMoveKit: {
            id: string;
            slug: string;
            original: string;
            aliases: string[];
            principais: string[];
            secundarios: string[];
            equipamentos: string[];
            movimentos: string[];
            dificuldade: string;
        };
        AlteracaoCapaAcademia: {
            /**
             * Format: int64
             * @description Imagem privada do espaço. Nulo restaura a capa padrão.
             */
            capaId: number | null;
            /**
             * Format: int64
             * @description Imagem que estava em uso antes da edição. Nulo ou ausente para a capa padrão.
             */
            anteriorId?: number | null;
        };
        CaixaMensal: {
            /** Format: int64 */
            recebimentosCentavos: number;
            /** Format: int64 */
            estornosCentavos: number;
            /** Format: int64 */
            despesasCentavos: number;
            /** Format: int64 */
            saldoLiquidoCentavos: number;
            /** Format: int64 */
            aReceberCentavos: number;
            /** Format: int64 */
            vencidosCentavos: number;
        };
        DespesaEntrada: {
            /** Format: date */
            data: string;
            categoria: string;
            descricao: string;
            /** Format: int64 */
            valorCentavos: number;
        };
        Despesa: {
            /** Format: date */
            data: string;
            categoria: string;
            descricao: string;
            /** Format: int64 */
            valorCentavos: number;
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            autorId: number;
            /** Format: date-time */
            criadaEm: string;
            /** Format: date-time */
            canceladaEm: string | null;
            canceladaPor: number | null;
        };
        PaginaDespesas: {
            items: components["schemas"]["Despesa"][];
            /** Format: int64 */
            total: number;
        };
        IdDespesa: {
            /** Format: int64 */
            id: number;
        };
        CentralAluno: {
            /**
             * Format: int64
             * @description Foto cadastral, somente para administração com vínculo ativo.
             */
            fotoId?: number;
            /** Format: int64 */
            id: number;
            nome: string;
            /** @enum {string} */
            status: "ativo" | "inativo" | "pendente" | "bloqueado";
            treinoId: number | null;
            /** @description O aluno já concluiu um treino nesta academia, mesmo que tenha outro ativo. */
            temTreinoConcluido: boolean;
            treino: string | null;
            retornoEm: string | null;
            retornar: boolean;
            ultimaAtividade: string | null;
            /** Format: int64 */
            diasSemAtividade: number;
            /** Format: int64 */
            seriesFeitas: number;
            /** Format: int64 */
            seriesPrevistas: number;
        };
        CentralCarteira: {
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            todos: number;
            /** Format: int64 */
            retornos: number;
            /**
             * Format: int64
             * @description Alunos ativos sem treino em aberto, inclusive quem já concluiu uma ficha.
             */
            semTreino: number;
            /** Format: int64 */
            inativos: number;
            items: components["schemas"]["CentralAluno"][];
        };
        CentralAcao: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            autorId: number;
            autor: string | null;
            /** @enum {string} */
            papel: "admin" | "treinador" | "recepcao";
            /** @enum {string} */
            metodo: "POST" | "PUT" | "PATCH" | "DELETE";
            rota: string;
            recursoId: number | null;
            /** Format: date-time */
            registradaEm: string;
        };
        CentralAuditoria: {
            /** Format: int64 */
            total: number;
            items: components["schemas"]["CentralAcao"][];
        };
        CentralUnidade: {
            /** Format: int64 */
            id: number;
            nome: string;
        };
        CentralRede: {
            /** Format: int64 */
            id: number;
            nome: string;
            unidades: number[];
        };
        CentralRedes: {
            unidades: components["schemas"]["CentralUnidade"][];
            redes: components["schemas"]["CentralRede"][];
        };
        CentralEntradaRede: {
            nome: string;
            unidades: number[];
        };
        CentralRedeSalva: {
            /** Format: int64 */
            id: number;
        };
        CentralIndicadores: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: int64 */
            mensalidadesCentavos: number;
            /** Format: int64 */
            vendasCentavos: number;
            /** Format: int64 */
            base: number;
            /** Format: int64 */
            retidos: number;
            /** Format: int64 */
            vencidas: number;
            /** Format: int64 */
            emAtraso: number;
            /** Format: int64 */
            atrasoCentavos: number;
            /** Format: int64 */
            reservas: number;
            /** Format: int64 */
            vagas: number;
            /** Format: int64 */
            aulas: number;
        };
        CentralRelatorio: {
            unidades: components["schemas"]["CentralIndicadores"][];
        };
        NovoPlano: {
            nome: string;
            /** Format: int64 */
            valorCentavos: number;
            duracaoMeses: number;
            condicoes?: string;
            ativo?: boolean;
        };
        Plano: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: int64 */
            valorCentavos: number;
            duracaoMeses: number;
            condicoes: string;
            ativo: boolean;
        };
        NovaAssinatura: {
            /** Format: int64 */
            alunoId: number;
            /** Format: int64 */
            planoId: number;
            /** Format: date */
            inicio: string;
        };
        Competencia: {
            competencia: string;
        };
        Mensalidade: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            valorCentavos: number;
            /** Format: date */
            vencimento: string;
            competencia: string;
            /** @enum {string} */
            status: "pendente" | "atrasado" | "pago";
        };
        Baixa: {
            /** @enum {string} */
            forma: "pix" | "dinheiro";
            motivo?: string;
        };
        Estorno: {
            motivo: string;
        };
        Pagamento: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            forma: "pix" | "dinheiro" | "cartao_credito" | "cartao_debito";
            /** Format: date-time */
            pagoEm: string;
            /** Format: date-time */
            estornadoEm: string | null;
            motivoEstorno: string | null;
            /** @enum {string} */
            origem: "manual" | "online";
            /** Format: int64 */
            baixadoPor?: number;
            /** Format: int64 */
            estornadoPor?: number;
            motivoBaixa?: string;
        };
        PaginaPlano: {
            items: components["schemas"]["Plano"][];
            total: number;
        };
        PaginaMensalidade: {
            items: components["schemas"]["Mensalidade"][];
            total: number;
        };
        PaginaPagamento: {
            items: components["schemas"]["Pagamento"][];
            total: number;
        };
        AtualizarPlano: {
            nome: string;
            /** Format: int64 */
            valorCentavos: number;
            duracaoMeses: number;
            condicoes?: string;
            ativo: boolean;
        };
        Assinatura: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            planoId: number;
            nome: string;
            /** Format: date */
            inicio: string;
            /** Format: date */
            fim: string;
            /** Format: int64 */
            valorCentavos: number;
            duracaoMeses: number;
            condicoes: string;
            ativa: boolean;
            /** @enum {string} */
            pausa?: "trancar" | "congelar";
            /** Format: date */
            retorno?: string;
            /** @enum {string} */
            encerramento?: "transferir" | "trocar";
            /** Format: date */
            encerradaDesde?: string;
            /**
             * Format: date
             * @description Próximo vencimento ainda não emitido, no fuso da unidade.
             */
            proximoVencimento?: string;
            /** Format: date-time */
            canceladaEm?: string;
        };
        PaginaAssinatura: {
            /**
             * @description Situação atual para treinos e novas reservas no dia local da unidade.
             * @enum {string}
             */
            acesso: "liberado" | "inativo" | "suspenso" | "sem_matricula" | "sem_mensalidade" | "em_atraso";
            /** @description A unidade tem uma conta Mercado Pago conectada. */
            pagamentoOnline: boolean;
            items: components["schemas"]["Assinatura"][];
            total: number;
        };
        ResultadoGeracaoMensalidades: {
            criadas: number;
        };
        EntradaConfiguracaoFiscal: {
            ativa: boolean;
            planosIds: number[];
        };
        ConfiguracaoFiscal: {
            ativa: boolean;
            planosIds: number[];
            disponivel: boolean;
            /** @enum {string|null} */
            ambiente: "producao" | "homologacao" | null;
            /** @description A configuração ativa pertence a outro perfil ou o emissor deixou de estar disponível. Ative novamente após conferir o emissor. */
            requerReativacao: boolean;
            /** @enum {string} */
            cadastro: "painel" | "operador" | "indisponivel" | "bloqueado";
            /** Format: date-time */
            validadeCertificado?: string;
            prestador?: components["schemas"]["PrestadorFiscal"];
            producaoPainel?: boolean;
        };
        NotaFiscal: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            pagamentoId: number;
            /** Format: int64 */
            alunoId: number;
            /** Format: int64 */
            planoId: number;
            competencia: string;
            /** Format: int64 */
            valorCentavos: number;
            /** @enum {string} */
            situacao: "pendente" | "dados_pendentes" | "enviando" | "incerta" | "rejeitada" | "emitida" | "bloqueada";
            chave: string | null;
            precisaRevisao: boolean;
            orientacao: string;
            /** @enum {string} */
            ambiente?: "homologacao" | "producao";
        };
        PaginaNotaFiscal: {
            items: components["schemas"]["NotaFiscal"][];
            total: number;
        };
        TributacaoIBSCBS: {
            /** @enum {string} */
            indFinal: "0" | "1";
            cIndOp: string;
            /** @enum {string} */
            indDest: "0";
            CST: string;
            cClassTrib: string;
        };
        PrestadorFiscal: {
            documento: string;
            serie: string;
            /** Format: int64 */
            primeiroNumero: number;
            nome: string;
            inscricaoMunicipal?: string;
            municipio: string;
            cep: string;
            logradouro: string;
            numero: string;
            bairro: string;
            /** @enum {string} */
            opSimpNac: "1" | "2" | "3";
            regEspTrib: string;
            cTribNac: string;
            cTribMun?: string;
            cNBS?: string;
            aliquotaCentesimos: number;
            retido: boolean;
            /** @enum {string} */
            layout: "1.01" | "NT009";
            ibsCbs?: components["schemas"]["TributacaoIBSCBS"];
        };
        EntradaEmissorFiscal: {
            prestador: components["schemas"]["PrestadorFiscal"];
            /** @description PKCS#12 codificado em base64. Até 512 KiB antes da codificação. */
            arquivo: string;
            senha: string;
            confirmarProducao?: boolean;
        };
        DocumentoFiscal: {
            chave: string;
            /** @description XML autorizado em base64. */
            xml: string;
        };
        HistoricoAluno: {
            /**
             * Format: int64
             * @description Foto cadastral, somente para administração com vínculo ativo.
             */
            fotoId?: number;
            /** Format: int64 */
            id: number;
            nome: string;
        };
        HistoricoAlunosPagina: {
            items: components["schemas"]["HistoricoAluno"][];
            total: number;
        };
        HistoricoMetrica: {
            tipo: string;
            valor: number;
            unidade: string;
        };
        HistoricoResposta: {
            campo: string;
            resposta: string;
        };
        HistoricoPonto: {
            regiao: string;
            local: string;
            lado: string;
            sensacao: string;
            intensidade: string;
            momento: string;
        };
        HistoricoRegistro: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            tipo: "avaliacao" | "triagem";
            /** Format: date-time */
            data: string;
            metricas: components["schemas"]["HistoricoMetrica"][];
            respostas: components["schemas"]["HistoricoResposta"][];
            pontos: components["schemas"]["HistoricoPonto"][];
        };
        HistoricoPagina: {
            items: components["schemas"]["HistoricoRegistro"][];
            total: number;
        };
        EntradaConfiguracaoIA: {
            /** @enum {string} */
            provedor: "openai" | "anthropic";
            respostasHabilitadas: boolean;
            treinosHabilitados: boolean;
        };
        ConfiguracaoIA: {
            /** @enum {string} */
            provedor: "openai" | "anthropic";
            respostasHabilitadas: boolean;
            treinosHabilitados: boolean;
            provedoresDisponiveis: ("openai" | "anthropic")[];
            cotaRestante: number;
            /** @description Gerações contabilizadas no dia UTC. */
            consumoDiario: number;
            limiteDiario: number;
            /** @description O espaço participa da liberação gradual, independentemente da ativação e das credenciais. */
            respostasElegiveis: boolean;
            respostasLiberadas: boolean;
        };
        ProdutoLojaEntrada: {
            nome: string;
            /** Format: int64 */
            precoCentavos: number;
        };
        ProdutoLoja: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: int64 */
            precoCentavos: number;
            /** Format: int64 */
            saldo: number;
        };
        AjusteLojaEntrada: {
            /** Format: int64 */
            variacao: number;
            motivo: string;
        };
        MovimentoLoja: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            variacao: number;
            motivo: string;
            /** @enum {string} */
            tipo: "ajuste" | "venda" | "estorno";
            vendaId: number | null;
            /** Format: date-time */
            criadaEm: string;
        };
        VendaLojaEntrada: {
            /** Format: int64 */
            produtoId: number;
            /** Format: int64 */
            quantidade: number;
            /** Format: int64 */
            vendedorId: number;
            treinadorId?: number | null;
        };
        VendaLoja: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            produtoId: number;
            produtoNome: string;
            /** Format: int64 */
            vendedorId: number;
            treinadorId: number | null;
            /** Format: int64 */
            quantidade: number;
            /** Format: int64 */
            unitarioCentavos: number;
            /** Format: int64 */
            valorCentavos: number;
            /** Format: date-time */
            realizadaEm: string;
            estornadaEm: string | null;
            motivoEstorno: string | null;
        };
        EstornoLojaEntrada: {
            motivo: string;
        };
        ConfiguracaoComissoesLoja: {
            /** Format: int64 */
            vendedorPontos: number;
            /** Format: int64 */
            treinadorPontos: number;
        };
        ComissaoLojaEntrada: {
            /** @enum {string} */
            tipo: "venda" | "pagamento";
            /** Format: int64 */
            origemId: number;
            vendedorId?: number | null;
            treinadorId?: number | null;
        };
        ComissaoLoja: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            tipo: "venda" | "pagamento";
            /** Format: int64 */
            origemId: number;
            /** @enum {string} */
            pessoaTipo: "vendedor" | "treinador";
            /** Format: int64 */
            pessoaId: number;
            /** Format: int64 */
            pontos: number;
            /** Format: int64 */
            baseCentavos: number;
            /** Format: int64 */
            valorCentavos: number;
            /** Format: date-time */
            realizadaEm: string;
            /** @enum {string} */
            status: "pendente" | "acertada" | "estornada";
            acertadaEm: string | null;
        };
        TotalComissaoLoja: {
            /** @enum {string} */
            pessoaTipo: "vendedor" | "treinador";
            /** Format: int64 */
            pessoaId: number;
            /** @enum {string} */
            status: "pendente" | "acertada" | "estornada";
            /** Format: int64 */
            valorCentavos: number;
        };
        ListaComissoesLoja: {
            items: components["schemas"]["ComissaoLoja"][];
            /** Format: int64 */
            total: number;
            totais: components["schemas"]["TotalComissaoLoja"][];
        };
        AtribuicaoComissoesLoja: {
            ids: number[];
        };
        AcertoComissaoLojaEntrada: {
            confirmado: boolean;
        };
        RecebimentoComissionavel: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            valorCentavos: number;
            /** Format: date-time */
            pagoEm: string;
        };
        IdentificadorLoja: {
            /** Format: int64 */
            id: number;
        };
        PaginaProdutosLoja: {
            items: components["schemas"]["ProdutoLoja"][];
            /** Format: int64 */
            total: number;
        };
        PaginaMovimentosLoja: {
            items: components["schemas"]["MovimentoLoja"][];
            /** Format: int64 */
            total: number;
        };
        PaginaVendasLoja: {
            items: components["schemas"]["VendaLoja"][];
            /** Format: int64 */
            total: number;
        };
        PaginaRecebimentosComissionaveis: {
            items: components["schemas"]["RecebimentoComissionavel"][];
            /** Format: int64 */
            total: number;
        };
        RegrasMatricula: {
            trancar: boolean;
            congelar: boolean;
            minimoDias: number;
            maximoDias: number;
            limitePausas: number;
            retornoAntecipado: boolean;
            transferirAluno: boolean;
            transferirUnidade: boolean;
            trocarPlano: boolean;
            manterFimNaTroca: boolean;
            exigirMotivo: boolean;
            exigirEmDia: boolean;
            /**
             * @description Acesso a treinos e reservas. Se omitido no PUT, preserva a regra da unidade.
             * @default em_dia
             * @enum {string}
             */
            acessoAluno: "em_dia" | "matricula" | "vinculo";
            recepcao: boolean;
        };
        PedidoMatricula: {
            /** @enum {string} */
            acao: "trancar" | "congelar" | "reativar" | "transferir" | "trocar";
            /** Format: date */
            retorno?: string;
            /** Format: int64 */
            alunoId?: number;
            /** Format: int64 */
            academiaId?: number;
            /** Format: int64 */
            planoId?: number;
            motivo?: string;
        };
        ConfirmacaoMatricula: {
            /** @enum {string} */
            acao: "trancar" | "congelar" | "reativar" | "transferir" | "trocar";
            /** Format: date */
            retorno?: string;
            /** Format: int64 */
            alunoId?: number;
            /** Format: int64 */
            academiaId?: number;
            /** Format: int64 */
            planoId?: number;
            motivo?: string;
            revisao: string;
        };
        PrevisaoMatricula: {
            revisao: string;
            /** Format: date */
            dia: string;
            /** Format: date */
            fim: string;
            /** Format: int64 */
            valorCentavos: number;
            emitidas: number;
            /** Format: date */
            proximoVencimento?: string;
            detalhe: string;
        };
        MovimentoMatricula: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            acao: "trancar" | "congelar" | "reativar" | "transferir" | "trocar" | "receber" | "iniciar";
            /** Format: date-time */
            registradoEm: string;
            autor?: string;
            /** Format: int64 */
            autorId: number;
            motivo: string;
            detalhe: string;
            /** Format: date */
            fimAnterior: string;
            /** Format: date */
            fim: string;
            /** Format: date */
            retorno?: string;
            /** Format: date */
            retomada?: string;
        };
        PaginaMovimentosMatricula: {
            items: components["schemas"]["MovimentoMatricula"][];
            total: number;
        };
        ConexaoMercadoPago: {
            disponivel: boolean;
            conectado: boolean;
        };
        UrlMercadoPago: {
            /** Format: uri */
            url: string;
        };
        CallbackMercadoPago: {
            code: string;
            state: string;
        };
        RecebimentoMercadoPago: {
            /** @constant */
            recebido: true;
        };
        NotificacaoMercadoPago: {
            /** @enum {string} */
            type: "payment" | "topic_chargebacks_wh" | "chargebacks" | "subscription_preapproval" | "subscription_authorized_payment";
            user_id: number | string;
            data: {
                id: number | string;
            };
        };
        RecorrenciaMercadoPago: {
            /** @enum {string} */
            situacao: "inativa" | "pendente" | "autorizada" | "pausada" | "cancelando" | "cancelada";
            /** Format: uri */
            url?: string;
            parcelasPendentes?: number;
        };
        EntradaSugestaoTreinoIA: {
            /** @enum {string} */
            objetivo: "forca" | "hipertrofia" | "resistencia" | "condicionamento" | "mobilidade" | "geral";
            frequenciaSemanal: number;
            /** @enum {string} */
            nivel: "iniciante" | "intermediario" | "avancado";
            orientacoes?: ("movimentos_controlados" | "priorizar_tecnica" | "progressao_gradual" | "atencao_amplitude")[];
            exercicioIds?: number[];
            triagemVersao?: number;
            revisada?: boolean;
            alunoId?: number;
        };
        ExercicioSugeridoIA: {
            exercicioId: number;
            nome: string;
            series: number;
            repeticoes: number;
            /** @constant */
            pesoGramas: 0;
            descansoSegundos: number;
            orientacoes: string;
        };
        SugestaoTreinoIA: {
            modelo: {
                nome: string;
                tipo: string;
                frequenciaSemanal: number;
                orientacoes: string;
                exercicios: components["schemas"]["ExercicioSugeridoIA"][];
            };
        };
        EntradaRespostaRapida: {
            titulo: string;
            atalho?: string | null;
            conteudo: string;
        };
        ColecaoRespostasRapidas: components["schemas"]["RespostaRapida"][];
        RespostaRapida: {
            id: number;
            titulo: string;
            atalho: string | null;
            conteudo: string;
        };
        SugestaoRespostaWhatsApp: {
            mensagemId: number;
            rascunho: string;
        };
        /** @description Preferências de interface e notificações do titular. PATCH aceita apenas os campos alterados. */
        PreferenciasPerfil: {
            notifications: boolean;
            emailUpdates: boolean;
            darkMode: boolean;
            offlineMode: boolean;
            hapticFeedback: boolean;
            autoUpdate: boolean;
            language: string;
            showNotificationIcon: boolean;
        };
        /** @description Preferências do titular. publicProfile=false oculta o perfil e suas publicações de outras pessoas. Progresso e avaliações permanecem restritos ao titular e ao treinador responsável, independentemente das preferências. */
        PrivacidadePerfil: {
            publicProfile: boolean;
            showWorkouts: boolean;
            showProgress: boolean;
            showClasses: boolean;
            showEvaluation: boolean;
        };
        /** @description Altera somente o titular. fotoId e endereco aceitam null para remoção. telefone, dataNascimento e endereco exigem vínculo com cadastro de aluno. */
        AlteracaoPerfil: {
            nome?: string;
            /** Format: int64 */
            fotoId?: number | null;
            preferencias?: {
                notifications?: boolean;
                emailUpdates?: boolean;
                darkMode?: boolean;
                offlineMode?: boolean;
                hapticFeedback?: boolean;
                autoUpdate?: boolean;
                language?: string;
                showNotificationIcon?: boolean;
            };
            privacidade?: {
                publicProfile?: boolean;
                showWorkouts?: boolean;
                showProgress?: boolean;
                showClasses?: boolean;
                showEvaluation?: boolean;
            };
            telefone?: string;
            /** Format: date */
            dataNascimento?: string;
            endereco?: components["schemas"]["EnderecoCadastro"] | null;
        };
        /** @description Perfil próprio da academia. telefone, dataNascimento e endereco vêm do cadastro do aluno vinculado e são omitidos quando indisponíveis. fotoId nulo indica ausência de foto. */
        Perfil: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            usuarioId: number;
            nome: string;
            /** Format: int64 */
            fotoId: number | null;
            preferencias: components["schemas"]["PreferenciasPerfil"];
            privacidade: components["schemas"]["PrivacidadePerfil"];
            telefone?: string;
            /** Format: date */
            dataNascimento?: string;
            endereco?: components["schemas"]["EnderecoCadastro"] | null;
        };
        AutorPublicacao: {
            /** Format: int64 */
            usuarioId: number;
            nome: string;
            /** Format: int64 */
            fotoId: number | null;
            /** @enum {string} */
            papel: "admin" | "treinador" | "recepcao" | "aluno";
        };
        Publicacao: {
            /** Format: int64 */
            id: number;
            conteudo: string;
            /** Format: int64 */
            midiaId: number | null;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            autor: components["schemas"]["AutorPublicacao"];
            curtidas: number;
            curtida: boolean;
            /** @description Somente para administração quando há uma denúncia pendente. */
            denunciada?: boolean;
            comentarios: number;
            comentariosDenunciados?: boolean;
        };
        /** @description Administrador ou treinador pode publicar texto ou mídia e notificar seguidores. Aluno ativo com perfil público deve enviar uma imagem própria e pode incluir legenda de até 1.000 caracteres, sem disparar avisos. Sem nome no perfil, retorna 409 com perfil_sem_nome. */
        NovaPublicacao: {
            conteudo?: string;
            /** Format: int64 */
            midiaId?: number | null;
            notificar?: boolean;
        } | {
            conteudo: string;
        } | {
            /** Format: int64 */
            midiaId: number;
        };
        /** @description Substitui texto e mídia. Omitir midiaId remove a mídia anterior. */
        EdicaoPublicacao: {
            conteudo?: string;
            /** Format: int64 */
            midiaId?: number | null;
        } | {
            conteudo: string;
        } | {
            /** Format: int64 */
            midiaId: number;
        };
        TreinadorDestaque: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: int64 */
            fotoId: number | null;
            seguindo: boolean;
        };
        /** @description Unidade fixa por tipo: weight (kg), body_fat_pct (%), lean_mass_pct (%), bmi (kg/m2), muscle_mass (kg), bone_mass (kg), body_water_pct (%), bmr (kcal/dia), metabolic_age (anos), visceral_fat (nivel), waist_circ (cm), hip_circ (cm), wh_ratio (razao), chest_circ (cm), arm_circ (cm), thigh_circ (cm), calf_circ (cm), rest_hr (bpm), bp_systolic (mmHg), bp_diastolic (mmHg), vo2max (ml/kg/min), height (cm), body_temp (°C). */
        NovaMetrica: {
            /** @enum {string} */
            tipo: "weight" | "body_fat_pct" | "lean_mass_pct" | "bmi" | "muscle_mass" | "bone_mass" | "body_water_pct" | "bmr" | "metabolic_age" | "visceral_fat" | "waist_circ" | "hip_circ" | "wh_ratio" | "chest_circ" | "arm_circ" | "thigh_circ" | "calf_circ" | "rest_hr" | "bp_systolic" | "bp_diastolic" | "vo2max" | "height" | "body_temp";
            valor: number;
            /** @enum {string} */
            unidade: "kg" | "%" | "kg/m2" | "kcal/dia" | "anos" | "nivel" | "cm" | "razao" | "bpm" | "mmHg" | "ml/kg/min" | "°C";
            /** Format: date-time */
            registradoEm: string;
        };
        /** @description Unidade fixa por tipo: weight (kg), body_fat_pct (%), lean_mass_pct (%), bmi (kg/m2), muscle_mass (kg), bone_mass (kg), body_water_pct (%), bmr (kcal/dia), metabolic_age (anos), visceral_fat (nivel), waist_circ (cm), hip_circ (cm), wh_ratio (razao), chest_circ (cm), arm_circ (cm), thigh_circ (cm), calf_circ (cm), rest_hr (bpm), bp_systolic (mmHg), bp_diastolic (mmHg), vo2max (ml/kg/min), height (cm), body_temp (°C). */
        MetricaFisicaEntrada: {
            /** @enum {string} */
            tipo: "weight" | "body_fat_pct" | "lean_mass_pct" | "bmi" | "muscle_mass" | "bone_mass" | "body_water_pct" | "bmr" | "metabolic_age" | "visceral_fat" | "waist_circ" | "hip_circ" | "wh_ratio" | "chest_circ" | "arm_circ" | "thigh_circ" | "calf_circ" | "rest_hr" | "bp_systolic" | "bp_diastolic" | "vo2max" | "height" | "body_temp";
            valor: number;
            /** @enum {string} */
            unidade: "kg" | "%" | "kg/m2" | "kcal/dia" | "anos" | "nivel" | "cm" | "razao" | "bpm" | "mmHg" | "ml/kg/min" | "°C";
        };
        /** @description Unidade fixa por tipo: weight (kg), body_fat_pct (%), lean_mass_pct (%), bmi (kg/m2), muscle_mass (kg), bone_mass (kg), body_water_pct (%), bmr (kcal/dia), metabolic_age (anos), visceral_fat (nivel), waist_circ (cm), hip_circ (cm), wh_ratio (razao), chest_circ (cm), arm_circ (cm), thigh_circ (cm), calf_circ (cm), rest_hr (bpm), bp_systolic (mmHg), bp_diastolic (mmHg), vo2max (ml/kg/min), height (cm), body_temp (°C). */
        Metrica: {
            /** Format: int64 */
            id: number;
            /** @enum {string} */
            tipo: "weight" | "body_fat_pct" | "lean_mass_pct" | "bmi" | "muscle_mass" | "bone_mass" | "body_water_pct" | "bmr" | "metabolic_age" | "visceral_fat" | "waist_circ" | "hip_circ" | "wh_ratio" | "chest_circ" | "arm_circ" | "thigh_circ" | "calf_circ" | "rest_hr" | "bp_systolic" | "bp_diastolic" | "vo2max" | "height" | "body_temp";
            valor: number;
            /** @enum {string} */
            unidade: "kg" | "%" | "kg/m2" | "kcal/dia" | "anos" | "nivel" | "cm" | "razao" | "bpm" | "mmHg" | "ml/kg/min" | "°C";
            /** Format: date-time */
            registradoEm: string;
            /** Format: int64 */
            avaliacaoId: number | null;
        };
        /** @description Registra uma avaliação com pelo menos uma métrica de cada tipo informado. Datas devem conter fuso explícito e não podem estar no futuro. */
        NovaAvaliacaoFisica: {
            /** Format: date-time */
            data: string;
            metricas: components["schemas"]["MetricaFisicaEntrada"][];
            observacoes?: string;
        };
        AvaliacaoFisica: {
            /** Format: int64 */
            id: number;
            /** Format: date-time */
            data: string;
            metricas: components["schemas"]["Metrica"][];
            observacoes: string;
        };
        PaginaPublicacao: {
            items: components["schemas"]["Publicacao"][];
            total: number;
        };
        PaginaTreinadorDestaque: {
            items: components["schemas"]["TreinadorDestaque"][];
            total: number;
        };
        PaginaMetrica: {
            items: components["schemas"]["Metrica"][];
            total: number;
        };
        PaginaAvaliacaoFisica: {
            items: components["schemas"]["AvaliacaoFisica"][];
            total: number;
        };
        BloqueioSocial: {
            /** Format: int64 */
            usuarioId: number;
            nome: string;
        };
        PaginaBloqueioSocial: {
            items: components["schemas"]["BloqueioSocial"][];
            total: number;
        };
        NovoComentarioSocial: {
            conteudo: string;
        };
        ComentarioSocial: {
            /** Format: int64 */
            id: number;
            conteudo: string;
            /** Format: date-time */
            criadoEm: string;
            autor: components["schemas"]["AutorPublicacao"];
            denunciado?: boolean;
        };
        PaginaComentarioSocial: {
            items: components["schemas"]["ComentarioSocial"][];
            total: number;
        };
        Prescricao: {
            /** Format: int64 */
            exercicioId: number;
            repeticoes: number;
            pesoGramas: number;
            series: number;
            descansoSegundos?: number;
            orientacoes?: string;
            /** Format: int64 */
            equipamentoId?: number;
        };
        ModeloTreino: {
            nome: string;
            exercicios: components["schemas"]["Prescricao"][];
            tipo?: string;
            frequenciaSemanal?: number;
            orientacoes?: string;
        };
        Atribuicao: {
            /** Format: int64 */
            alunoId: number;
            /** Format: int64 */
            modeloId: number;
        };
        ResumoTreino: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: int64 */
            modeloId: number;
            tipo: string;
            frequenciaSemanal: number;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            concluidoEm: string | null;
            /** @enum {string} */
            status: "pendente" | "em_andamento" | "concluido";
        };
        ExercicioTreino: {
            /** Format: int64 */
            exercicioId: number;
            repeticoes: number;
            pesoGramas: number;
            series: number;
            nome: string;
            descansoSegundos: number;
            orientacoes: string;
            /** Format: int64 */
            equipamentoId?: number;
            descricao: string;
            movekit?: components["schemas"]["FichaMoveKit"];
            /** Format: int64 */
            videoId?: number;
        };
        Serie: {
            /** Format: int64 */
            exercicioId: number;
            repeticoes: number;
            pesoGramas: number;
            serie: number;
        };
        Treino: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: int64 */
            modeloId: number;
            /** Format: int64 */
            alunoId: number;
            exercicios: components["schemas"]["ExercicioTreino"][];
            seriesRealizadas: components["schemas"]["SerieRealizada"][];
            tipo: string;
            frequenciaSemanal: number;
            orientacoes: string;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            concluidoEm: string | null;
            /** @enum {string} */
            status: "pendente" | "em_andamento" | "concluido";
        };
        /** @description Com alunoId, a equipe agenda. Sem alunoId, o titular escolhe um horário disponível e o local vem da disponibilidade. */
        NovaAvaliacao: {
            /** Format: int64 */
            treinadorId: number;
            /** Format: date-time */
            inicio: string;
            /** Format: date-time */
            fim: string;
            local?: string;
            /** Format: int64 */
            alunoId?: number;
        };
        Avaliacao: {
            /** Format: int64 */
            id: number;
            /** Format: int64 */
            treinadorId: number;
            /** Format: date-time */
            inicio: string;
            /** Format: date-time */
            fim: string;
            local: string;
            /** Format: date-time */
            canceladaEm?: string;
        };
        PaginaResumoTreino: {
            items: components["schemas"]["ResumoTreino"][];
            total: number;
        };
        PaginaAvaliacao: {
            items: components["schemas"]["Avaliacao"][];
            total: number;
        };
        SerieRealizada: {
            /** Format: int64 */
            exercicioId: number;
            repeticoes: number;
            pesoGramas: number;
            serie: number;
            /** Format: date-time */
            realizadaEm: string;
        };
        ResumoModeloTreino: {
            /** Format: int64 */
            id: number;
            nome: string;
            tipo: string;
            frequenciaSemanal: number;
            orientacoes: string;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            /** Format: date-time */
            arquivadoEm?: string;
        };
        DetalheModeloTreino: {
            /** Format: int64 */
            id: number;
            nome: string;
            tipo: string;
            frequenciaSemanal: number;
            orientacoes: string;
            /** Format: date-time */
            criadoEm: string;
            /** Format: date-time */
            atualizadoEm: string;
            /** Format: date-time */
            arquivadoEm?: string;
            exercicios: components["schemas"]["ExercicioTreino"][];
        };
        PaginaModeloTreino: {
            items: components["schemas"]["ResumoModeloTreino"][];
            total: number;
        };
        NovoEquipamentoTreino: {
            nome: string;
            /** @enum {string} */
            tipo?: "Anilha" | "Banco" | "Barra" | "Barra fixa" | "Barras paralelas" | "Bastão" | "Bicicleta" | "Bola medicinal" | "Bola suíça" | "Cadeira" | "Caixote" | "Corda naval" | "Disco deslizante" | "Elástico" | "Fitas de suspensão" | "Halter" | "Kettlebell" | "Landmine" | "Máquina" | "Mochila" | "Parede" | "Polia" | "Poste ou bastão de apoio" | "Rack de agachamento" | "Rolo de punho" | "Rolo miofascial" | "Toalha" | "Trenó";
            /** @enum {string} */
            imagem?: "halter" | "banco" | "barra" | "kettlebell" | "anilha" | "bola";
            modelo?: string;
        };
        EquipamentoTreino: {
            /** Format: int64 */
            id: number;
            nome: string;
            /** Format: date-time */
            arquivadoEm?: string;
            /** @enum {string} */
            tipo?: "Anilha" | "Banco" | "Barra" | "Barra fixa" | "Barras paralelas" | "Bastão" | "Bicicleta" | "Bola medicinal" | "Bola suíça" | "Cadeira" | "Caixote" | "Corda naval" | "Disco deslizante" | "Elástico" | "Fitas de suspensão" | "Halter" | "Kettlebell" | "Landmine" | "Máquina" | "Mochila" | "Parede" | "Polia" | "Poste ou bastão de apoio" | "Rack de agachamento" | "Rolo de punho" | "Rolo miofascial" | "Toalha" | "Trenó";
            /** @enum {string} */
            imagem?: "halter" | "banco" | "barra" | "kettlebell" | "anilha" | "bola";
            /** @description Exercícios ativos da academia que usam este tipo. Zero quando não há tipo. */
            totalExercicios?: number;
            modelo?: string;
        };
        PaginaEquipamentoTreino: {
            items: components["schemas"]["EquipamentoTreino"][];
            total: number;
        };
        PedidoReagendamentoAvaliacao: {
            /** Format: date-time */
            inicio: string;
            /** Format: date-time */
            fim: string;
        };
        ModeloEquipamento: {
            modelo: string;
            nome: string;
            /** @enum {string} */
            tipo?: "Anilha" | "Banco" | "Barra" | "Barra fixa" | "Barras paralelas" | "Bastão" | "Bicicleta" | "Bola medicinal" | "Bola suíça" | "Cadeira" | "Caixote" | "Corda naval" | "Disco deslizante" | "Elástico" | "Fitas de suspensão" | "Halter" | "Kettlebell" | "Landmine" | "Máquina" | "Mochila" | "Parede" | "Polia" | "Poste ou bastão de apoio" | "Rack de agachamento" | "Rolo de punho" | "Rolo miofascial" | "Toalha" | "Trenó";
            categoria: string;
            apelidos: string[];
            /** @enum {string} */
            estado: "ativo" | "arquivado" | "disponivel";
            totalExercicios: number;
        };
        CatalogoEquipamentos: {
            items: components["schemas"]["ModeloEquipamento"][];
        };
        SelecaoEquipamentos: {
            modelos: string[];
        };
        ResultadoEquipamentos: {
            adicionados: number;
            ignorados: number;
        };
        PerguntaTriagem: {
            id: string;
            texto: string;
            opcoes: {
                valor: string;
                rotulo: string;
            }[];
            /** @enum {string} */
            figura?: "masculino" | "feminino";
            ponto?: components["schemas"]["PontoTriagem"];
        };
        EtapaTriagem: {
            /** @enum {string} */
            estado: "nova" | "aberta" | "expirada" | "cancelada" | "recusada" | "concluida";
            versao: number;
            pergunta?: components["schemas"]["PerguntaTriagem"];
        };
        FichaTriagem: {
            /** @enum {string} */
            estado: "nova" | "aberta" | "expirada" | "cancelada" | "recusada" | "concluida";
            versao: number;
            pergunta?: components["schemas"]["PerguntaTriagem"];
            idade: number;
            /** @enum {string} */
            modo?: "presencial" | "link" | "whatsapp" | "app";
            whatsapp: boolean;
            token?: string;
            /** @enum {string} */
            envio?: "pendente" | "enviado" | "falha";
            /** Format: date-time */
            atualizadaEm?: string;
            resumo?: {
                campo: string;
                resposta: string;
            }[];
            revisao: boolean;
            /** @enum {string} */
            objetivo?: "forca" | "hipertrofia" | "resistencia" | "condicionamento" | "mobilidade" | "geral";
            /** @enum {string} */
            nivel?: "iniciante" | "intermediario" | "avancado";
            frequenciaSemanal?: number;
            treinoId?: number;
            /** @enum {string} */
            figura?: "masculino" | "feminino";
            pontos?: components["schemas"]["PontoTriagem"][];
            /** @enum {string} */
            roteiro?: "padrao" | "personalizado";
            /** @description O aluno pode responder a uma nova triagem no app. */
            aplicativo?: boolean;
        };
        AcaoTriagem: {
            /** @enum {string} */
            acao: "iniciar" | "responder" | "cancelar";
            /** @enum {string} */
            modo?: "presencial" | "link" | "whatsapp" | "app";
            versao: number;
            pergunta?: string;
            opcao?: string;
            /** @enum {string} */
            lado?: "esquerdo" | "direito" | "ambos" | "centro";
            /** @enum {string} */
            figura?: "masculino" | "feminino";
            /** @description Na abertura, solicitar duas perguntas complementares de rotina em uma única geração. */
            personalizar?: boolean;
        };
        RespostaTriagem: {
            token: string;
            versao?: number;
            pergunta?: string;
            opcao?: string;
            /** @enum {string} */
            lado?: "esquerdo" | "direito" | "ambos" | "centro";
            /** @enum {string} */
            figura?: "masculino" | "feminino";
        };
        TreinoIndividual: {
            versao: number;
            modelo: components["schemas"]["ModeloTreino"];
            /** @constant */
            revisado: true;
        };
        PontoTriagem: {
            regiao: string;
            local: string;
            /** @enum {string} */
            lado: "esquerdo" | "direito" | "ambos" | "centro";
            sensacao: string;
            intensidade: string;
            momento: string;
        };
        RespostaTriagemApp: {
            versao: number;
            pergunta: string;
            opcao: string;
            /** @enum {string} */
            lado?: "esquerdo" | "direito" | "ambos" | "centro";
            /** @enum {string} */
            figura?: "masculino" | "feminino";
        };
        CanalWhatsApp: {
            disponivel: boolean;
            conectado: boolean;
            wabaId?: string;
            phoneNumberId?: string;
            telefone?: string;
            /** @enum {string} */
            provedor: "oficial" | "evolution";
            disponivelEvolution: boolean;
            disponivelOficial: boolean;
            /** @enum {string} */
            estado?: "criando" | "conectando" | "conectado" | "desconectado";
            qrCode?: string;
        };
        ConfigurarWhatsApp: {
            wabaId: string;
            phoneNumberId: string;
            token: string;
        };
        EnviarTextoWhatsApp: {
            texto: string;
        };
        MensagemWhatsApp: {
            id: number;
            conversaId: number;
            /** @enum {string} */
            estado: "reservada" | "incerta" | "enviada" | "entregue" | "lida" | "falha";
            provedorId: string | null;
            /** Format: date-time */
            ocorridaEm: string;
        };
        RecebimentoWhatsApp: {
            /** @constant */
            recebido: true;
        };
    };
    responses: {
        /** @description Parâmetros ou dados inválidos. */
        Erro400: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Token ausente ou inválido. */
        Erro401: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Operação sem permissão no contexto atual. */
        Erro403: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Recurso não encontrado neste contexto. */
        Erro404: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Conflito com o estado atual. */
        Erro409: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
        /** @description Falha interna. */
        Erro500: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Erro"];
            };
        };
    };
    parameters: {
        /** @description Índice da página, a partir de zero. */
        page: number;
        /** @description Quantidade por página. */
        pageSize: number;
        /** @description Trecho literal do nome. */
        q: string;
        /** @description Identificador da academia. */
        id: number;
        /** @description Identificador positivo do recurso. */
        usuarioId: number;
        /** @description Identificador positivo do recurso. */
        alunoId: number;
        /** @description Identificador positivo do recurso. */
        assinaturaId: number;
        /** @description Identificador positivo do recurso. */
        mensalidadeId: number;
        /** @description Identificador positivo do recurso. */
        pagamentoId: number;
        /** @description Início inclusivo do intervalo. */
        inicio: string;
        /** @description Fim exclusivo do intervalo. */
        fim: string;
        /** @description Chave de reenvio por solicitante e academia. */
        ChaveReserva: string;
        /** @description Identificador positivo do recurso. */
        aulaId: number;
        /** @description Identificador positivo do recurso. */
        reservaId: number;
        /** @description Identificador positivo do recurso. */
        modeloId: number;
        /** @description Identificador positivo do recurso. */
        treinoId: number;
        /** @description Identificador positivo do recurso. */
        avaliacaoId: number;
        tipoAula: "yoga" | "funcional" | "outro";
        statusAula: "scheduled" | "confirmed" | "cancelled" | "in_progress" | "completed";
        treinadorFiltro: number;
        TreinadorAgendaId: number;
        /** @description Identificador positivo do recurso. */
        treinadorId: number;
        /** @description Identificador positivo do recurso. */
        exercicioId: number;
        statusAluno: "ativo" | "inativo" | "pendente" | "bloqueado";
        statusTreinador: "ativo" | "inativo" | "ferias" | "afastado";
        planoId: number;
        planoBusca: string;
        planoAtivo: boolean;
        notaId: number;
        publicacaoId: number;
        /** @description Identificador do comentário na publicação. */
        comentarioId: number;
        EquipamentoTreinoId: number;
    };
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getHealth: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description API disponível. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        status: "ok";
                    };
                };
            };
        };
    };
    getReadiness: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description API disponível. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        status: "ok";
                    };
                };
            };
            /** @description Banco ausente ou indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @constant */
                        status: "indisponivel";
                    };
                };
            };
        };
    };
    consultarExclusao: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Situação atual do pedido. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PedidoExclusao"];
                };
            };
            401: components["responses"]["Erro401"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarExclusao: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcaoExclusao"];
            };
        };
        responses: {
            /** @description Situação atual do pedido. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PedidoExclusao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            500: components["responses"]["Erro500"];
        };
    };
    minhaConta: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Conta"];
                };
            };
            401: components["responses"]["Erro401"];
            500: components["responses"]["Erro500"];
        };
    };
    revogarVinculo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                usuarioId: components["parameters"]["usuarioId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    convidarFuncionario: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConviteEquipe"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Convite"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    aceitarConviteEquipe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Convite"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarEquipe: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaMembroEquipe"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    listarMinhasReservas: {
        parameters: {
            query?: {
                inicio?: string;
                cancelada?: boolean;
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaMinhaReserva"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    listarInativos: {
        parameters: {
            query?: {
                dias?: number;
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAcompanhamento"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    obterAcompanhamento: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HistoricoAcompanhamento"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    registrarAcompanhamento: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcompanhamentoEntrada"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarSerieAulas: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaSerieAulas"];
            };
        };
        responses: {
            /** @description Solicitação repetida sem novo efeito. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SerieAulasCriada"];
                };
            };
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SerieAulasCriada"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    cancelarProximasAulasSerie: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                serieId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarEsperaAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaEsperaAula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    entrarEsperaAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaEsperaAula"];
            };
        };
        responses: {
            /** @description Solicitação repetida sem novo efeito. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    sairEsperaAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
                esperaId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    obterSerieDaAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Série encontrada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SerieAulasCriada"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    listarAulas: {
        parameters: {
            query: {
                /** @description Início inclusivo do intervalo. */
                inicio: components["parameters"]["inicio"];
                /** @description Fim exclusivo do intervalo. */
                fim: components["parameters"]["fim"];
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                /** @description Trecho literal do nome. */
                q?: components["parameters"]["q"];
                tipo?: components["parameters"]["tipoAula"];
                status?: components["parameters"]["statusAula"];
                treinadorId?: components["parameters"]["treinadorFiltro"];
                /** @description Somente aulas futuras agendadas ou confirmadas com início no intervalo. */
                proximas?: boolean;
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    criarAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaAula"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    obterAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Aula encontrada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Aula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaAula"];
            };
        };
        responses: {
            /** @description Aula alterada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Aula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    cancelarAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Aula cancelada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Aula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarReservas: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaReserva"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    reservarVaga: {
        parameters: {
            query?: never;
            header?: {
                /** @description Chave de reenvio por solicitante e academia. */
                "Idempotency-Key"?: components["parameters"]["ChaveReserva"];
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                aulaId: components["parameters"]["aulaId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PedidoReserva"];
            };
        };
        responses: {
            /** @description Reenvio do pedido com a mesma chave. Retorna a reserva original. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    cancelarReserva: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                reservaId: components["parameters"]["reservaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    confirmarPresenca: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                reservaId: components["parameters"]["reservaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarDisponibilidadeTreinador: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinadorId: components["parameters"]["TreinadorAgendaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DisponibilidadeTreinador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    salvarDisponibilidadeTreinador: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinadorId: components["parameters"]["TreinadorAgendaId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PedidoDisponibilidadeTreinador"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarHorariosDisponiveis: {
        parameters: {
            query: {
                data: string;
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinadorId: components["parameters"]["TreinadorAgendaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaHorariosDisponiveis"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarAgendaTreinador: {
        parameters: {
            query: {
                /** @description Início inclusivo do intervalo. */
                inicio: components["parameters"]["inicio"];
                /** @description Fim exclusivo do intervalo. */
                fim: components["parameters"]["fim"];
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinadorId: components["parameters"]["TreinadorAgendaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAgendaTreinador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarLocaisAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta realizada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": string[];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    cadastrarLocalAula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    nome: string;
                };
            };
        };
        responses: {
            /** @description Consulta realizada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        nome: string;
                    };
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarMesaIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MesaIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    salvarAgenteIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaAgenteIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgenteIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    removerAgenteIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Agente removido. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    criarTarefaIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaTarefaIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TarefaIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 429. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    alterarTarefaIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MudancaTarefaIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TarefaIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 429. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    enviarArquivo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "image/jpeg": string;
                "image/png": string;
                "image/webp": string;
                "video/mp4": string;
            };
        };
        responses: {
            /** @description Arquivo criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            /** @description Arquivo excede o limite. */
            413: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Tipo não aceito. */
            415: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            500: components["responses"]["Erro500"];
        };
    };
    linkArquivo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                arquivoId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Link temporário. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        url: string;
                    };
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarAssistente: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AssistenteIA"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    salvarAssistente: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaAssistenteIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AssistenteIA"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
            /** @description Serviço indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    conversarAssistente: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaChatIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespostaChatIA"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            /** @description Cota diária atingida. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            500: components["responses"]["Erro500"];
            /** @description Falha no provedor. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Serviço indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    consultarFontesIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConsultaFontesIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PreviaFontesIA"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    listarMateriaisIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BibliotecaIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    salvarMaterialIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaMaterialIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MaterialIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    removerMaterialIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                codigo: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VersaoMaterialIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VersaoMaterialIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    prioridadesIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResumoDiaIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    consultarAssistentesWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PainelCanalIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    configurarAssistentesWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AssistenteCanalIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AssistenteCanalIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    decidirAcaoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                acaoId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DecisaoCanalIA"];
            };
        };
        responses: {
            /** @description Sucesso sem conteúdo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    cancelarVisitaWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                visitaId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso sem conteúdo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    consultarDuracaoTreinoIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinoId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DuracaoTreinoIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    gravarDuracaoTreinoIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                treinoId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DuracaoTreinoIA"];
            };
        };
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DuracaoTreinoIA"];
                };
            };
            /** @description Erro 400. */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 401. */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 403. */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 404. */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 409. */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 500. */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Erro 503. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    listarConversasWhatsApp: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                alunoId?: number;
                estado?: "aberta" | "encerrada";
                minhas?: boolean;
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaConversasWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    detalharConversaWhatsApp: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                conversaId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DetalheConversaWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    agirConversaWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                conversaId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcaoAtendimentoWhatsApp"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversaAtendimentoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarEquipeAtendimentoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EquipeAtendimentoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarDisponibilidadeAtendimentoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DisponibilidadeAtendimentoWhatsApp"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AtendenteWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarDistribuicaoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DistribuicaoAtendimentoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarDistribuicaoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DistribuicaoAtendimentoWhatsApp"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DistribuicaoAtendimentoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    obterAutomacaoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConfiguracaoAutomacaoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    configurarAutomacaoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfiguracaoAutomacaoWhatsApp"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConfiguracaoAutomacaoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    obterConsentimentoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                alunoId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsentimentoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    registrarConsentimentoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                alunoId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaConsentimentoWhatsApp"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConsentimentoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarEnviosAutomacaoWhatsApp: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaEnviosAutomacaoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    executarAutomacaoWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultadoAutomacaoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarPreviaAutomacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PreviaAutomacao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    listarNotificacoes: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                q?: string;
                lida?: boolean;
                tipo?: "info" | "warning" | "success" | "error";
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAvisos"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    lerTodasNotificacoes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarComunicado: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoComunicado"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdComunicado"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    limparTodasNotificacoes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    lerNotificacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notificacaoId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    limparNotificacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notificacaoId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    registrarDispositivo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DispositivoAviso"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    removerDispositivo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DispositivoAviso"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarComunicados: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaComunicados"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    cancelarComunicado: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notificacaoId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarAcademia: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaAcademia"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Academia"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarAcademia: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Academia"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    atualizarAcademia: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcademiaEdicao"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarAlunos: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                /** @description Trecho literal do nome. */
                q?: components["parameters"]["q"];
                status?: components["parameters"]["statusAluno"];
                treinadorId?: number;
                /** @description A ordenação ocorre antes da paginação. O id desempata na mesma direção. */
                orderBy?: "nome" | "status" | "telefone" | "maxReservas" | "criadoEm";
                direction?: "asc" | "desc";
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAluno"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    cadastrarAluno: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoAluno"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Aluno"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    emitirConvite: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Convite"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    aceitarConvite: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Convite"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarTreinadores: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                /** @description Trecho literal do nome. */
                q?: components["parameters"]["q"];
                status?: components["parameters"]["statusTreinador"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaTreinador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    cadastrarTreinador: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoTreinador"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarExercicios: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                /** @description Trecho literal do nome. */
                q?: components["parameters"]["q"];
                /** @description Filtra exercícios MoveKit por dificuldade antes da paginação. */
                dificuldade?: "Iniciante" | "Intermediário" | "Avançado";
                /** @description Equipamento exato na ficha MoveKit. */
                equipamento?: "Anilha" | "Banco" | "Barra" | "Barra fixa" | "Barras paralelas" | "Bastão" | "Bicicleta" | "Bola medicinal" | "Bola suíça" | "Cadeira" | "Caixote" | "Corda naval" | "Disco deslizante" | "Elástico" | "Fitas de suspensão" | "Halter" | "Kettlebell" | "Landmine" | "Máquina" | "Mochila" | "Parede" | "Peso corporal" | "Polia" | "Poste ou bastão de apoio" | "Rack de agachamento" | "Rolo de punho" | "Rolo miofascial" | "Toalha" | "Trenó";
                /** @description Grupo muscular principal na ficha MoveKit. */
                musculo?: "Adutores" | "Antebraços" | "Bíceps" | "Core" | "Costas" | "Glúteos" | "Lombar" | "Ombros" | "Panturrilhas" | "Peitoral" | "Pescoço" | "Posteriores de coxa" | "Quadríceps" | "Tibial anterior" | "Trapézio" | "Tríceps";
                /** @description IDs MoveKit prioritários, em ordem, sem excluir os demais resultados. */
                destaques?: string;
                /** @description Modelo específico do catálogo. Usar sem o filtro geral equipamento. */
                modeloEquipamento?: string;
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaExercicio"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    criarExercicio: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoExercicio"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarAluno: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Aluno"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    atualizarAluno: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoAluno"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    inativarAluno: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarTreinador: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinadorId: components["parameters"]["treinadorId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Treinador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    atualizarTreinador: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinadorId: components["parameters"]["treinadorId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EditarTreinador"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    inativarTreinador: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinadorId: components["parameters"]["treinadorId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarExercicio: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                exercicioId: components["parameters"]["exercicioId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Exercicio"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    atualizarExercicio: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                exercicioId: components["parameters"]["exercicioId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoExercicio"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    arquivarExercicio: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                exercicioId: components["parameters"]["exercicioId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarEspecialidades: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta realizada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": string[];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    atualizarCapaAcademia: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AlteracaoCapaAcademia"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarCaixa: {
        parameters: {
            query: {
                mes: string;
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CaixaMensal"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    listarDespesas: {
        parameters: {
            query: {
                mes: string;
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaDespesas"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    criarDespesa: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DespesaEntrada"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdDespesa"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    cancelarDespesa: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                despesaId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Despesa cancelada. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    carteiraCentral: {
        parameters: {
            query?: {
                filtro?: "todos" | "retornos" | "inativos" | "semTreino";
                q?: string;
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consultar a carteira de alunos permitida e os retornos */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CentralCarteira"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    auditoriaCentral: {
        parameters: {
            query: {
                mes: string;
                autorId?: number;
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consultar ações da equipe no mês local */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CentralAuditoria"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    relatorioCentral: {
        parameters: {
            query: {
                mes: string;
                redeId?: number;
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consultar indicadores do mês por unidade autorizada */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CentralRelatorio"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    redesCentral: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Listar redes particulares e unidades administradas */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CentralRedes"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarRedeCentral: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CentralEntradaRede"];
            };
        };
        responses: {
            /** @description Agrupar unidades para consolidação */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CentralRedeSalva"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarRedeCentral: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                redeId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CentralEntradaRede"];
            };
        };
        responses: {
            /** @description Alterar o agrupamento de unidades */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CentralRedeSalva"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    removerRedeCentral: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                redeId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Desfazer o agrupamento sem excluir unidades */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarPlanos: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                q?: components["parameters"]["planoBusca"];
                ativo?: components["parameters"]["planoAtivo"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaPlano"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    criarPlano: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoPlano"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    criarAssinatura: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaAssinatura"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    gerarMensalidade: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Competencia"];
            };
        };
        responses: {
            /** @description A competência já existia. Mesmo identificador. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarMensalidades: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaMensalidade"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    listarPagamentos: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                mensalidadeId: components["parameters"]["mensalidadeId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaPagamento"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    registrarBaixa: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                mensalidadeId: components["parameters"]["mensalidadeId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Baixa"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    estornarPagamento: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                pagamentoId: components["parameters"]["pagamentoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Estorno"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarPlano: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                planoId: components["parameters"]["planoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Plano"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    atualizarPlano: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                planoId: components["parameters"]["planoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AtualizarPlano"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    desativarPlano: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                planoId: components["parameters"]["planoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    cancelarAssinatura: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarAssinaturas: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAssinatura"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    gerarMensalidadesLote: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Competencia"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultadoGeracaoMensalidades"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarConfiguracaoFiscal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConfiguracaoFiscal"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    salvarConfiguracaoFiscal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaConfiguracaoFiscal"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConfiguracaoFiscal"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarNotasFiscais: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                situacao?: "pendente" | "dados_pendentes" | "enviando" | "incerta" | "rejeitada" | "emitida" | "bloqueada";
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaNotaFiscal"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    reprocessarNotaFiscal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notaId: components["parameters"]["notaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotaFiscal"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    cadastrarEmissorFiscal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaEmissorFiscal"];
            };
        };
        responses: {
            /** @description Prestador e credencial gravados. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    baixarXMLNotaFiscal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                notaId: components["parameters"]["notaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sucesso. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentoFiscal"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Serviço indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    listarAlunosHistorico: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                q?: string;
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HistoricoAlunosPagina"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarHistoricoAluno: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                tipo?: "avaliacao" | "triagem";
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HistoricoPagina"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarConfiguracaoIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Configuração atual. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConfiguracaoIA"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarConfiguracaoIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaConfiguracaoIA"];
            };
        };
        responses: {
            /** @description Configuração atualizada. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConfiguracaoIA"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            500: components["responses"]["Erro500"];
            /** @description Provedor indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    listarProdutosLoja: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                /** @description Trecho literal do nome. */
                q?: components["parameters"]["q"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Listar produtos e saldos */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaProdutosLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarProdutoLoja: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProdutoLojaEntrada"];
            };
        };
        responses: {
            /** @description Cadastrar produto */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentificadorLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarProdutoLoja: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                produtoId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProdutoLojaEntrada"];
            };
        };
        responses: {
            /** @description Alterar nome e preço */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentificadorLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarMovimentosLoja: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                produtoId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Listar movimentações */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaMovimentosLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    ajustarEstoqueLoja: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                produtoId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AjusteLojaEntrada"];
            };
        };
        responses: {
            /** @description Registrar ajuste de estoque */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentificadorLoja"];
                };
            };
            /** @description Registrar ajuste de estoque */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentificadorLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarVendasLoja: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Listar vendas */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaVendasLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    registrarVendaLoja: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VendaLojaEntrada"];
            };
        };
        responses: {
            /** @description Registrar venda de produto */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentificadorLoja"];
                };
            };
            /** @description Registrar venda de produto */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentificadorLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    estornarVendaLoja: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                vendaId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EstornoLojaEntrada"];
            };
        };
        responses: {
            /** @description Estornar venda e repor estoque */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentificadorLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarConfiguracaoComissoesLoja: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consultar percentuais de comissão */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConfiguracaoComissoesLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    configurarComissoesLoja: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfiguracaoComissoesLoja"];
            };
        };
        responses: {
            /** @description Configurar percentuais de comissão */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConfiguracaoComissoesLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarComissoesLoja: {
        parameters: {
            query: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                pessoaTipo?: string;
                pessoaId?: number;
                status?: string;
                /** @description Início inclusivo do intervalo. */
                inicio: components["parameters"]["inicio"];
                /** @description Fim exclusivo do intervalo. */
                fim: components["parameters"]["fim"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Listar comissões e totais por pessoa */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ListaComissoesLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    atribuirComissoesLoja: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ComissaoLojaEntrada"];
            };
        };
        responses: {
            /** @description Atribuir comissão a recebimento existente */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AtribuicaoComissoesLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    acertarComissaoLoja: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                comissaoId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcertoComissaoLojaEntrada"];
            };
        };
        responses: {
            /** @description Confirmar acerto interno */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IdentificadorLoja"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarRecebimentosComissionaveis: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Listar pagamentos ativos de mensalidades */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaRecebimentosComissionaveis"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarRegrasMatricula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consultar as regras de matrícula da unidade */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RegrasMatricula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    salvarRegrasMatricula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RegrasMatricula"];
            };
        };
        responses: {
            /** @description Configurar permissões e limites de matrícula */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RegrasMatricula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    historicoMatricula: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Listar as alterações desta matrícula */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaMovimentosMatricula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarMatricula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfirmacaoMatricula"];
            };
        };
        responses: {
            /** @description Confirmar a alteração da matrícula com a revisão da prévia */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    preverMatricula: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PedidoMatricula"];
            };
        };
        responses: {
            /** @description Revisar o efeito sobre a vigência e os vencimentos */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PrevisaoMatricula"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarMercadoPago: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConexaoMercadoPago"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Integração indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    desconectarMercadoPago: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Integração indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    autorizarMercadoPago: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UrlMercadoPago"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Integração indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    concluirMercadoPago: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CallbackMercadoPago"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Integração indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    checkoutMercadoPago: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                mensalidadeId: components["parameters"]["mensalidadeId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UrlMercadoPago"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Integração indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    notificarMercadoPago: {
        parameters: {
            query: {
                "data.id": string;
            };
            header: {
                "X-Signature": string;
                "X-Request-Id": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NotificacaoMercadoPago"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecebimentoMercadoPago"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Integração indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    consultarRecorrenciaMercadoPago: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Situação confirmada ou em preparação. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecorrenciaMercadoPago"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Provedor indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    iniciarRecorrenciaMercadoPago: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Situação confirmada ou em preparação. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecorrenciaMercadoPago"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Provedor indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    cancelarRecorrenciaMercadoPago: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                assinaturaId: components["parameters"]["assinaturaId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Cancelamento confirmado. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description Provedor indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    sugerirTreinoIA: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaSugestaoTreinoIA"];
            };
        };
        responses: {
            /** @description Modelo editável com nomes do catálogo e carga inicial zero. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SugestaoTreinoIA"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            /** @description Cota diária atingida. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            500: components["responses"]["Erro500"];
            /** @description Falha ou resposta inválida do provedor. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Provedor indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    listarRespostasRapidas: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ColecaoRespostasRapidas"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarRespostaRapida: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaRespostaRapida"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespostaRapida"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarRespostaRapida: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                respostaId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EntradaRespostaRapida"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RespostaRapida"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    excluirRespostaRapida: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                respostaId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Resposta removida. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    sugerirRespostaWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                conversaId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SugestaoRespostaWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            /** @description Geração indisponível ou limitada. */
            429: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            500: components["responses"]["Erro500"];
            /** @description Geração indisponível ou limitada. */
            502: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
            /** @description Geração indisponível ou limitada. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    obterPerfilSocial: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Perfil"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    alterarPerfilSocial: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AlteracaoPerfil"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Perfil"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarPublicacoes: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                /** @description Somente denúncias pendentes, exclusivo para administradores. */
                denunciadas?: boolean;
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaPublicacao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarPublicacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaPublicacao"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Publicacao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    obterPublicacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Publicacao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    excluirPublicacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    editarPublicacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EdicaoPublicacao"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Publicacao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    curtirPublicacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Publicacao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    descurtirPublicacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Publicacao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarTreinadoresDestaque: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaTreinadorDestaque"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    seguirTreinador: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinadorId: components["parameters"]["treinadorId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    deixarSeguirTreinador: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinadorId: components["parameters"]["treinadorId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarMetricas: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaMetrica"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    registrarMetrica: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaMetrica"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Metrica"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarAvaliacoesFisicas: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAvaliacaoFisica"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    registrarAvaliacaoFisica: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaAvaliacaoFisica"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AvaliacaoFisica"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    denunciarPublicacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    revisarDenuncias: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    bloquearAutor: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                usuarioId: components["parameters"]["usuarioId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    desbloquearAutor: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                usuarioId: components["parameters"]["usuarioId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarBloqueiosSociais: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaBloqueioSocial"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarComentarios: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaComentarioSocial"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarComentario: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoComentarioSocial"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ComentarioSocial"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    excluirComentario: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
                /** @description Identificador do comentário na publicação. */
                comentarioId: components["parameters"]["comentarioId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    denunciarComentario: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
                /** @description Identificador do comentário na publicação. */
                comentarioId: components["parameters"]["comentarioId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    revisarDenunciaComentario: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                publicacaoId: components["parameters"]["publicacaoId"];
                /** @description Identificador do comentário na publicação. */
                comentarioId: components["parameters"]["comentarioId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarModelosTreino: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaModeloTreino"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarModeloTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ModeloTreino"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarModeloTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                modeloId: components["parameters"]["modeloId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DetalheModeloTreino"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    editarModeloTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                modeloId: components["parameters"]["modeloId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ModeloTreino"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    arquivarModeloTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                modeloId: components["parameters"]["modeloId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    atribuirTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Atribuicao"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinoId: components["parameters"]["treinoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Treino"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    editarTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinoId: components["parameters"]["treinoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ModeloTreino"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarTreinos: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaResumoTreino"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    registrarSerie: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinoId: components["parameters"]["treinoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Serie"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    agendarAvaliacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovaAvaliacao"];
            };
        };
        responses: {
            /** @description Recurso criado. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    listarAvaliacoes: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                treinadorId?: number;
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consulta concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaAvaliacao"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    reagendarAvaliacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                avaliacaoId: components["parameters"]["avaliacaoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PedidoReagendamentoAvaliacao"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    cancelarAvaliacao: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                avaliacaoId: components["parameters"]["avaliacaoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            500: components["responses"]["Erro500"];
        };
    };
    listarEquipamentosTreino: {
        parameters: {
            query?: {
                /** @description Índice da página, a partir de zero. */
                page?: components["parameters"]["page"];
                /** @description Quantidade por página. */
                pageSize?: components["parameters"]["pageSize"];
                /** @description Trecho literal do nome. */
                q?: components["parameters"]["q"];
                /** @description Filtra por tipos de equipamento separados por vírgulas antes de paginar. */
                tipos?: string;
                /** @description Ordena por nome ou pelo número de exercícios ativos em ordem decrescente, com desempate pelo nome e ID. */
                ordem?: "nome" | "exercicios";
            };
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PaginaEquipamentoTreino"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarEquipamentoTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoEquipamentoTreino"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    atualizarEquipamentoTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                equipamentoId: components["parameters"]["EquipamentoTreinoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NovoEquipamentoTreino"];
            };
        };
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    arquivarEquipamentoTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                equipamentoId: components["parameters"]["EquipamentoTreinoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    concluirTreino: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                treinoId: components["parameters"]["treinoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída sem corpo. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    catalogoEquipamentos: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogoEquipamentos"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    adicionarEquipamentos: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SelecaoEquipamentos"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResultadoEquipamentos"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarTriagem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Consultar a ficha do aluno sob responsabilidade da equipe. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FichaTriagem"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    atualizarTriagem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcaoTriagem"];
            };
        };
        responses: {
            /** @description Iniciar, responder no balcão ou cancelar a ficha por versão. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FichaTriagem"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    criarTreinoIndividual: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                /** @description Identificador positivo do recurso. */
                alunoId: components["parameters"]["alunoId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TreinoIndividual"];
            };
        };
        responses: {
            /** @description Salvar uma prescrição revisada por ficha concluída. */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Identificador"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    responderTriagem: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RespostaTriagem"];
            };
        };
        responses: {
            /** @description Consultar ou responder só a pergunta atual pelo link individual de 48 horas. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EtapaTriagem"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarMinhaTriagem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Etapa da ficha individual sem histórico ou token. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EtapaTriagem"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    responderMinhaTriagem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RespostaTriagemApp"];
            };
        };
        responses: {
            /** @description Etapa da ficha individual sem histórico ou token. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EtapaTriagem"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
        };
    };
    consultarWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CanalWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description WhatsApp indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    conectarWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfigurarWhatsApp"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CanalWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description WhatsApp indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    desconectarWhatsApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Canal revogado. */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description WhatsApp indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    enviarTextoWhatsApp: {
        parameters: {
            query?: never;
            header: {
                "Idempotency-Key": string;
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
                conversaId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EnviarTextoWhatsApp"];
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MensagemWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description WhatsApp indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    desafiarWhatsApp: {
        parameters: {
            query: {
                "hub.mode": string;
                "hub.verify_token": string;
                "hub.challenge": string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Desafio confirmado. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            401: components["responses"]["Erro401"];
            /** @description WhatsApp indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    receberWhatsApp: {
        parameters: {
            query?: never;
            header: {
                "X-Hub-Signature-256": string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @constant */
                    object: "whatsapp_business_account";
                    entry: Record<string, never>[];
                };
            };
        };
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecebimentoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            500: components["responses"]["Erro500"];
            /** @description WhatsApp indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    parearEvolution: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Operação concluída. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CanalWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            403: components["responses"]["Erro403"];
            404: components["responses"]["Erro404"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description WhatsApp indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
    receberEvolution: {
        parameters: {
            query?: never;
            header: {
                "X-Treinopp-Evolution-Secret": string;
            };
            path: {
                /** @description Identificador da academia. */
                id: components["parameters"]["id"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    event: string;
                    instance: string;
                    data: unknown;
                    destination?: string;
                    date_time?: string;
                    sender?: string;
                    server_url?: string;
                    apikey?: string;
                };
            };
        };
        responses: {
            /** @description Evento recebido. */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RecebimentoWhatsApp"];
                };
            };
            400: components["responses"]["Erro400"];
            401: components["responses"]["Erro401"];
            409: components["responses"]["Erro409"];
            500: components["responses"]["Erro500"];
            /** @description WhatsApp indisponível. */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Erro"];
                };
            };
        };
    };
}
