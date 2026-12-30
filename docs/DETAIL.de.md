# viaim

viaim verbindet DeepSeek Harness über den offiziellen viaim-MCP-Server mit deinen viaim-Aufnahmen. Nachdem du dein viaim-Konto verbunden hast, kann der Agent Aufnahmen finden, Transkripte lesen und vorhandene KI-Zusammenfassungen lesen.

## Verbinden

Öffne **Plugins**, wähle das Plugin viaim und dann **viaim verbinden**. Dein Browser öffnet die Autorisierungsseite von viaim. Bestätige die Berechtigung `records:read` und kehre zu DSH zurück; der Verbindungsstatus wird auf derselben Seite aktualisiert.

DSH speichert die Autorisierung im Credential-Service. Durch Abmelden wird die von DSH gespeicherte Kopie entfernt. Um den Zugriff auf der viaim-Seite zu widerrufen, verwende die Konto- oder Autorisierungseinstellungen von viaim.

## Was gelesen werden kann

Der Server stellt acht schreibgeschützte Tools bereit:

- `viaim_list_records` — aktuelle viaim-Aufnahmen auflisten;
- `viaim_list_records_by_time` — Aufnahmen nach Erstellungszeitraum auflisten;
- `viaim_list_updated_records` — kürzlich aktualisierte Aufnahmen auflisten;
- `viaim_get_record` — Details und Transkript einer Aufnahme lesen;
- `viaim_get_summary` — die vorhandene KI-Zusammenfassung einer Aufnahme lesen;
- `viaim_list_listening_records` — Listening-Aufnahmen auflisten;
- `viaim_list_fusion_records` — Fusion-Aufnahmen auflisten;
- `viaim_list_uploaded_records` — hochgeladene Audio-/Videoaufnahmen und Dateien auflisten.

Die Toolnamen in DSH beginnen mit `mcp__viaim_records__`. Zum Beispiel listet `mcp__viaim_records__viaim_list_records` aktuelle Aufnahmen auf. Die genauen Tools und Parameter ergeben sich aus der aktuellen MCP-Tool-Liste des Servers.

Listeneinträge enthalten `record_id`, `title`, `record_time` und `create_time`; Listen aktualisierter Einträge enthalten außerdem `updated_at` und `server_time`. Beim Lesen eines Transkripts kann eine temporäre `file_url` zurückgegeben werden, wenn sie verfügbar ist. Mit `include_record_metadata=true` können außerdem der Aufnahmetyp, Fusionsbereiche, Markierungen und Satzdetails enthalten sein.

Das Plugin stellt außerdem den Skill `viaim-records` bereit. Der Agent kann ihn bei viaim-Aufgaben laden, wenn er Hinweise zur Tool-Auswahl, zu Zeiträumen oder zu Cursorn benötigt; er ersetzt nicht die aktuellen Tool-Schemata des Servers.

## Beispiele

- Liste meine aktuellen viaim-Aufnahmen mit Titeln und Aufnahmezeiten auf.
- Finde die viaim-Aufnahmen, die ich letzte Woche erstellt habe, die ältesten zuerst.
- Suche in meinen Aufnahmen nach einer Projekt-Retrospektive und lies die vorhandene KI-Zusammenfassung.
- Finde mein letztes Projektmeeting und fasse Transkript und Aufgaben zusammen; markiere unklare Verantwortliche und Fristen.
- Zeige die zuletzt aktualisierten viaim-Aufnahmen mit Titel und Aktualisierungszeit.

## Datenschutz

Siehe die [Datenschutzerklärung von viaim](https://h.viaim.cn/pages/webstatic/viaim-privacy.html).

## Einschränkungen

- Das Plugin liest nur vorhandene Aufnahmen, Transkripte und Zusammenfassungen. Es bearbeitet, löscht oder erstellt diese Inhalte nicht.
- Die Verbindung erfordert die dynamische OAuth-Clientregistrierung und einen Browser-Callback auf dem Computer, auf dem DSH läuft.
- Der Standardendpunkt ist `https://yun.viaim.cn/center/mcp`. Ändert sich `url`, passt die gespeicherte Autorisierung nicht mehr zum Endpunkt; verbinde das Konto dann erneut.
- Ergebnisse stammen nur aus dem angemeldeten viaim-Konto. Leere Ergebnisse werden als leer angezeigt und nicht als Fehler behandelt.
