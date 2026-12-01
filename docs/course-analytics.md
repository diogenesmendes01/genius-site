# Medição do site GENIUS

As 11 páginas próprias do site registram acessos na propriedade GA4 `G-5LJF4YYFZB`. As cinco páginas de divulgação (home, curso, detalhes, metodologia e escola) usam o contêiner `GTM-5P7FCWLJ` para medir a navegação e as ações do visitante. Os dois IDs são públicos. [Camada de dados do Google](https://developers.google.com/tag-platform/tag-manager/datalayer)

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

O identificador técnico é aleatório por acesso e o armazenamento de Analytics e de anúncios fica desativado nesse documento. Use os relatórios operacionais para contar visitas agregadas. Uma mesma pessoa pode gerar várias visitas, sem continuidade de sessão entre essas páginas. Um acesso ao retorno de matrícula só indica que essa página abriu. [Consentimento e armazenamento do Google](https://developers.google.com/tag-platform/security/concepts/consent-mode)

**Teste local.** Abra a home em `localhost` ou `127.0.0.1`, clique em detalhes e depois em um CTA do WhatsApp. No console, `window.dataLayer?.map(command => Array.from(command))` mostra os eventos daquela página. Para inspecionar `course_details_click` antes da navegação, abra o link de detalhes em outra aba com Ctrl/Cmd + clique e examine a home. A prévia funciona inclusive com servidor estático e mantém os eventos na memória local.

**Após o deploy.** Em uma página de divulgação publicada, confira o contêiner e o destino pelo Tag Assistant. No guia, escolha uma modalidade e clique em WhatsApp para conferir os eventos em **Tempo real** ou **DebugView**. Para conferir um acesso operacional, abra a guia de rede do navegador, filtre por `collect` e verifique o evento `page_view`, o título `GENIUS` e o endereço da tabela. [Tag Assistant](https://tagassistant.google.com/)
