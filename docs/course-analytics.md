# Medição do site GENIUS

As 11 páginas próprias do site estão configuradas para enviar acessos à propriedade GA4 `G-5LJF4YYFZB`. As cinco páginas de divulgação (home, curso, detalhes, metodologia e escola) usam o contêiner `GTM-5P7FCWLJ` para medir a navegação e as ações do visitante. Os dois IDs são públicos. [Camada de dados do Google](https://developers.google.com/tag-platform/tag-manager/datalayer)

O contêiner usa a camada de dados existente e a tag recebe uma configuração com `send_page_view: false`. O site registra uma visualização por carregamento de documento e um evento distinto para as etapas do guia. A medição otimizada pode continuar ligada, inclusive para rolagens. Nas opções do fluxo, desative **Cliques de saída** se quiser evitar que o Google registre o URL do WhatsApp com a mensagem pré-preenchida. Em **Visualizações de página**, desmarque a coleta por alterações do histórico se quiser contar a navegação interna apenas em `guide_screen_view`. [Guia de visualizações](https://developers.google.com/analytics/devguides/collection/ga4/views) e [opções de medição otimizada](https://support.google.com/analytics/answer/9216061)

| Evento | O que foi medido |
| --- | --- |
| `page_view` | Um carregamento de um dos 11 documentos navegáveis. Um diretório e seu `index.html` usam o mesmo endereço canônico. |
| `course_details_click` | Clique que abre o guia a partir da home ou de outra página pública. |
| `guide_screen_view` | Abertura de uma etapa do guia, inclusive a primeira. Usa a tela exibida após a navegação e evita duplicatas ao trocar o fuso ou reabrir a mesma etapa por outro endereço. |
| `whatsapp_click` | Clique para abrir o WhatsApp da escola. |
| `enrollment_click` | Clique em um link para a página de matrícula, quando disponível. |
| `guide_level_select` | Escolha de um dos níveis A1 a C2 pelos botões do guia. |
| `guide_material_open` | Abertura de um material pela capa na estante do guia. |
| `guide_video_play` | Reprodução ou retomada de um depoimento. |

Para segmentar os relatórios, registre dimensões personalizadas de escopo **Evento** para `course_page`, `course_mode`, `guide_screen`, `course_level` e `material_id`. O parâmetro `video_number` identifica o depoimento quando informado. O clique no WhatsApp mede a saída para o aplicativo. Mensagens, inscrições confirmadas e pagamentos dependem dos respectivos sistemas.

Os eventos próprios usam nomes e opções conhecidos. A URL da página enviada é canônica, o referenciador contém apenas a origem, e os eventos excluem o texto da mensagem, valores de formulário e parâmetros da URL. GPC, Do Not Track ou a opção de desativação `ga-disable-G-5LJF4YYFZB` são respeitados. Para um site com uma plataforma de consentimento, configure os consentimentos da propriedade antes da tag.

## Acessos às páginas operacionais

| Página | `course_page` | Endereço usado no GA4 |
| --- | --- | --- |
| Matrícula | `enrollment` | `/matricula/` |
| Retorno da matrícula | `enrollment_return` | `/matricula/success.html` |
| Pesquisa | `survey` | `/encuesta/` |
| Equipe | `team` | `/equipe/` |
| Painel | `dashboard` | `/dashboard/` |
| Informe | `report` | `/dashboard/informe.html` |

Nessas seis páginas, a medição registra apenas o carregamento. O código da escola envia a rota da tabela e a origem da página anterior para um documento HTML vazio de endereço fixo. Esse documento usa a tag GA4 direta, com título fixo `GENIUS` e política de referrer `no-referrer`, e é removido ao concluir o evento. Os ouvintes automáticos da tag atuam no documento vazio. Formulários, títulos personalizados, respostas, notas e filtros do painel ficam no documento principal. O iframe usa a mesma origem da escola e separa os documentos para medição. Evite adicionar scripts de terceiros ou um contêiner GTM a esse arquivo.

O documento usa um identificador aleatório por carregamento e define `analytics_storage` e `ad_storage` como `denied`. O GA4 recebe sinais sem cookies quando o envio é concluído. Uma mesma pessoa pode abrir várias páginas, sem continuidade de sessão entre esses acessos. A visita ao retorno da matrícula indica apenas que essa página abriu. [Consentimento e armazenamento do Google](https://developers.google.com/tag-platform/security/concepts/consent-mode)

Nos relatórios padrão, a disponibilidade dessas visualizações depende da elegibilidade da propriedade para modelagem comportamental e da identidade de relatório selecionada. Quando a modelagem está ativa, o GA4 pode exibir os eventos com consentimento negado e usa a contagem observada de `page_view`. A elegibilidade e a exibição dessas rotas nos relatórios da escola ainda precisam de confirmação. [Modelagem comportamental no GA4](https://support.google.com/analytics/answer/11161109?hl=pt-BR)

**Teste local.** Abra a home em `localhost` ou `127.0.0.1`, clique em detalhes e depois em um CTA do WhatsApp. No console, `window.dataLayer?.map(command => Array.from(command))` mostra os eventos daquela página. Para inspecionar `course_details_click` antes da navegação, abra o link de detalhes em outra aba com Ctrl/Cmd + clique e examine a home. A prévia funciona inclusive com servidor estático e mantém os eventos na memória local.

**Validação em produção**

1. Em uma página de divulgação publicada, confira o contêiner e o destino pelo Tag Assistant. No guia, escolha uma modalidade e clique em WhatsApp para conferir os eventos em **Tempo real** ou **DebugView**. [Tag Assistant](https://tagassistant.google.com/)
2. Abra uma rota operacional por HTTPS, por exemplo `/matricula/`, e anote o horário. Na aba de rede, confira se o documento `/operational-metrics.html` enviou um único `page_view` com título `GENIUS` e o endereço canônico. Verifique no console se a política de segurança de conteúdo bloqueou a tag ou o envio.
3. Na propriedade da escola, procure o caminho em **Páginas em tempo real**. Após o processamento, confira a dimensão de caminho da página no relatório **Páginas e telas**, para a data da visita. Se a rota continuar ausente, confira a elegibilidade e a identidade em **Administrador → Identidade do relatório** antes de usar o GA4 como contador dessas visitas. [Relatório de páginas em tempo real](https://support.google.com/analytics/answer/17154557?hl=pt-BR) e [modelagem comportamental](https://support.google.com/analytics/answer/11161109?hl=pt-BR)
