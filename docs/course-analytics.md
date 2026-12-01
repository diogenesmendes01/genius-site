# Medição do catálogo e do guia

As cinco páginas públicas (home, curso, detalhes, metodologia e escola) carregam o contêiner da GENIUS `GTM-5P7FCWLJ`. O código usa o destino GA4 da escola `G-5LJF4YYFZB` para registrar a visita e as ações no catálogo e no guia. Os IDs são públicos. O script de produção é `https://www.googletagmanager.com/gtm.js?id=GTM-5P7FCWLJ`. [Camada de dados do Google](https://developers.google.com/tag-platform/tag-manager/datalayer)

O contêiner usa a camada de dados existente e a tag recebe uma configuração com `send_page_view: false`. O site registra uma visualização por carregamento de documento e um evento distinto para as etapas do guia. A medição otimizada pode continuar ligada, inclusive para rolagens. Nas opções do fluxo, desative **Cliques de saída** se quiser evitar que o Google registre o URL do WhatsApp com a mensagem pré-preenchida. Em **Visualizações de página**, desmarque a coleta por alterações do histórico se quiser contar a navegação interna apenas em `guide_screen_view`. [Guia de visualizações](https://developers.google.com/analytics/devguides/collection/ga4/views) e [opções de medição otimizada](https://support.google.com/analytics/answer/9216061)

| Evento | O que foi medido |
| --- | --- |
| `page_view` | Um carregamento de uma das cinco páginas públicas. |
| `course_details_click` | Clique que abre o guia a partir da home ou de outra página pública. |
| `guide_screen_view` | Abertura de uma etapa do guia, inclusive a primeira. Usa a tela exibida após a navegação e evita duplicatas ao trocar o fuso ou reabrir a mesma etapa por outro endereço. |
| `whatsapp_click` | Clique para abrir o WhatsApp da escola. |
| `enrollment_click` | Clique em um link para a página de matrícula, quando disponível. |
| `guide_level_select` | Escolha de um dos níveis A1 a C2 pelos botões do guia. |
| `guide_material_open` | Abertura de um material pela capa na estante do guia. |
| `guide_video_play` | Reprodução ou retomada de um depoimento. |

Para segmentar os relatórios, registre dimensões personalizadas de escopo **Evento** para `course_page`, `course_mode`, `guide_screen`, `course_level` e `material_id`. O parâmetro `video_number` identifica o depoimento quando informado. O clique no WhatsApp mede a saída para o aplicativo. Mensagens, inscrições confirmadas e pagamentos dependem dos respectivos sistemas.

Os eventos próprios usam nomes e opções conhecidos. A URL da página enviada é canônica, o referenciador contém apenas a origem, e os eventos excluem o texto da mensagem, valores de formulário e parâmetros da URL. GPC, Do Not Track ou a opção de desativação `ga-disable-G-5LJF4YYFZB` são respeitados. Para um site com uma plataforma de consentimento, configure os consentimentos da propriedade antes da tag.

**Teste local.** Abra a home em `localhost` ou `127.0.0.1`, clique em detalhes e depois em um CTA do WhatsApp. No console, `window.dataLayer?.map(command => Array.from(command))` mostra os eventos daquela página. Para inspecionar `course_details_click` antes da navegação, abra o link de detalhes em outra aba com Ctrl/Cmd + clique e examine a home. A prévia funciona inclusive com servidor estático e mantém os eventos na memória local.

**Após o deploy.** Abra uma página publicada no [Tag Assistant](https://tagassistant.google.com/) e confirme as tags `GTM-5P7FCWLJ` e `G-5LJF4YYFZB`. Abra o guia, escolha uma modalidade, clique em WhatsApp e confira os eventos em **Tempo real** ou **DebugView** na propriedade GENIUS.
