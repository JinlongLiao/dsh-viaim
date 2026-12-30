# viaim

viaim conecta DeepSeek Harness con tus grabaciones de viaim a través del servidor MCP oficial de viaim. Después de conectar tu cuenta de viaim, el agente puede buscar grabaciones, leer transcripciones y leer resúmenes de IA existentes.

## Conectar

Abre **Plugins**, selecciona el complemento viaim y elige **Conectar viaim**. El navegador abrirá la página de autorización de viaim. Confirma el permiso `records:read` y vuelve a DSH; el estado de la conexión se actualizará en la misma página.

DSH guarda la autorización en su servicio de credenciales. Al cerrar sesión se elimina la copia guardada por DSH. Para revocar el acceso en viaim, usa la configuración de cuenta o autorización de viaim.

## Qué se puede leer

El servidor expone ocho herramientas de solo lectura:

- `viaim_list_records` — mostrar grabaciones recientes de viaim;
- `viaim_list_records_by_time` — mostrar grabaciones creadas en un intervalo de tiempo;
- `viaim_list_updated_records` — mostrar grabaciones actualizadas recientemente;
- `viaim_get_record` — leer los detalles y la transcripción de una grabación;
- `viaim_get_summary` — leer el resumen de IA existente de una grabación;
- `viaim_list_listening_records` — mostrar grabaciones de escucha;
- `viaim_list_fusion_records` — mostrar grabaciones de fusión;
- `viaim_list_uploaded_records` — mostrar grabaciones de audio/vídeo y archivos subidos.

Los nombres de las herramientas en DSH empiezan por `mcp__viaim_records__`. Por ejemplo, `mcp__viaim_records__viaim_list_records` muestra las grabaciones recientes. El conjunto exacto de herramientas y parámetros procede de la lista de herramientas MCP actual del servidor.

Los elementos de lista incluyen `record_id`, `title`, `record_time` y `create_time`; las listas de actualizaciones también incluyen `updated_at` y `server_time`. Al leer una transcripción puede devolverse un `file_url` temporal cuando está disponible. Con `include_record_metadata=true`, la respuesta también puede incluir el tipo de grabación, los intervalos de fusión, las marcas y los detalles de las frases.

El complemento también aporta la skill `viaim-records`. El agente puede cargarla cuando una tarea de viaim necesita orientación sobre la elección de herramientas, los rangos de tiempo o los cursores; no sustituye los esquemas actuales de herramientas del servidor.

## Ejemplos

- Muestra mis grabaciones recientes de viaim con sus títulos y horas de grabación.
- Busca las grabaciones de viaim que creé la semana pasada, de la más antigua a la más reciente.
- Busca en mis grabaciones una retrospectiva de proyecto y lee el resumen de IA existente.
- Busca mi última reunión de proyecto y resume su transcripción y tareas, marcando responsables y plazos no definidos.
- Muestra las grabaciones de viaim actualizadas más recientemente, con su título y hora de actualización.

## Privacidad

Consulta la [política de privacidad de viaim](https://h.viaim.cn/pages/webstatic/viaim-privacy.html).

## Limitaciones

- El complemento solo lee grabaciones, transcripciones y resúmenes existentes. No edita, elimina ni crea estos contenidos.
- La conexión requiere el registro dinámico de cliente OAuth y una devolución de llamada del navegador en el equipo donde se ejecuta DSH.
- El punto de conexión predeterminado es `https://yun.viaim.cn/center/mcp`. Si cambias `url`, la autorización guardada ya no coincidirá con el punto de conexión; vuelve a conectar la cuenta.
- Los resultados proceden únicamente de la cuenta de viaim con la sesión iniciada. Los resultados vacíos se muestran como vacíos, no como un error.
