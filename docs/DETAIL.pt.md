# viaim

O viaim conecta o DeepSeek Harness às suas gravações do viaim por meio do servidor MCP oficial do viaim. Depois de conectar sua conta viaim, o agente pode encontrar gravações, ler transcrições e ler resumos de IA existentes.

## Conectar

Abra **Plugins**, selecione o plugin viaim e escolha **Conectar viaim**. Seu navegador abre a página de autorização do viaim. Confirme a permissão `records:read` e volte ao DSH; o status da conexão é atualizado na mesma página.

O DSH armazena a autorização em seu serviço de credenciais. Ao sair, a cópia salva pelo DSH é removida. Para revogar o acesso no lado do viaim, use as configurações de conta ou autorização do viaim.

## O que é possível ler

O servidor expõe oito ferramentas somente leitura:

- `viaim_list_records` — listar gravações recentes do viaim;
- `viaim_list_records_by_time` — listar gravações criadas em um intervalo de tempo;
- `viaim_list_updated_records` — listar gravações atualizadas recentemente;
- `viaim_get_record` — ler os detalhes e a transcrição de uma gravação;
- `viaim_get_summary` — ler o resumo de IA existente de uma gravação;
- `viaim_list_listening_records` — listar gravações de escuta;
- `viaim_list_fusion_records` — listar gravações de fusão;
- `viaim_list_uploaded_records` — listar gravações de áudio/vídeo e arquivos enviados.

Os nomes das ferramentas no DSH começam com `mcp__viaim_records__`. Por exemplo, `mcp__viaim_records__viaim_list_records` lista gravações recentes. O conjunto exato de ferramentas e parâmetros vem da lista atual de ferramentas MCP do servidor.

Os itens de lista incluem `record_id`, `title`, `record_time` e `create_time`; as listas de atualizações também incluem `updated_at` e `server_time`. Ao ler uma transcrição, um `file_url` temporário pode ser retornado quando disponível. Com `include_record_metadata=true`, a resposta também pode incluir o tipo de gravação, intervalos de fusão, marcações e detalhes das frases.

O plugin também contribui com a skill `viaim-records`. O agente pode carregá-la quando uma tarefa do viaim precisar de orientação sobre escolha de ferramentas, intervalos de tempo ou cursores; ela não substitui os esquemas atuais de ferramentas do servidor.

## Exemplos

- Liste minhas gravações recentes do viaim com títulos e horários de gravação.
- Encontre as gravações do viaim que criei na semana passada, da mais antiga para a mais recente.
- Pesquise nas minhas gravações uma retrospectiva de projeto e leia o resumo de IA existente.
- Encontre minha reunião de projeto mais recente e resuma a transcrição e os itens de ação, indicando responsáveis e prazos não definidos.
- Mostre as gravações do viaim atualizadas mais recentemente, com título e horário de atualização.

## Privacidade

Consulte a [política de privacidade do viaim](https://h.viaim.cn/pages/webstatic/viaim-privacy.html).

## Limitações

- O plugin lê apenas gravações, transcrições e resumos existentes. Ele não edita, exclui nem cria esses conteúdos.
- A conexão exige registro dinâmico de cliente OAuth e um retorno de chamada do navegador no computador que executa o DSH.
- O endpoint padrão é `https://yun.viaim.cn/center/mcp`. Alterar `url` faz com que a autorização armazenada não corresponda mais ao endpoint; conecte a conta novamente.
- Os resultados vêm apenas da conta viaim conectada. Resultados vazios são exibidos como vazios, não como erro.
