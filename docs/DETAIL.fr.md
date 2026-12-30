# viaim

viaim relie DeepSeek Harness à vos enregistrements viaim via le serveur MCP officiel de viaim. Une fois votre compte viaim connecté, l’agent peut rechercher des enregistrements, lire des transcriptions et lire les résumés d’IA existants.

## Connexion

Ouvrez **Plugins**, sélectionnez le plugin viaim, puis choisissez **Connecter viaim**. Votre navigateur ouvre la page d’autorisation viaim. Confirmez l’autorisation `records:read`, puis revenez dans DSH ; l’état de connexion est mis à jour sur la même page.

DSH conserve l’autorisation dans son service d’identifiants. La déconnexion supprime la copie enregistrée par DSH. Pour révoquer l’accès côté viaim, utilisez les paramètres de compte ou d’autorisation de viaim.

## Contenu lisible

Le serveur expose huit outils en lecture seule :

- `viaim_list_records` — lister les enregistrements viaim récents ;
- `viaim_list_records_by_time` — lister les enregistrements créés sur une période donnée ;
- `viaim_list_updated_records` — lister les enregistrements mis à jour récemment ;
- `viaim_get_record` — lire les détails et la transcription d’un enregistrement ;
- `viaim_get_summary` — lire le résumé d’IA existant d’un enregistrement ;
- `viaim_list_listening_records` — lister les enregistrements d’écoute ;
- `viaim_list_fusion_records` — lister les enregistrements fusion ;
- `viaim_list_uploaded_records` — lister les enregistrements audio/vidéo et fichiers importés.

Les noms des outils dans DSH commencent par `mcp__viaim_records__`. Par exemple, `mcp__viaim_records__viaim_list_records` liste les enregistrements récents. La liste exacte des outils et des paramètres provient de la liste d’outils MCP actuelle du serveur.

Les éléments de liste incluent `record_id`, `title`, `record_time` et `create_time` ; les listes de mises à jour incluent aussi `updated_at` et `server_time`. La lecture d’une transcription peut renvoyer un `file_url` temporaire lorsqu’il est disponible. Avec `include_record_metadata=true`, la réponse peut aussi inclure le type d’enregistrement, les plages de fusion, les marques et les détails des phrases.

Le plugin fournit également la skill `viaim-records`. L’agent peut la charger lorsqu’une tâche viaim a besoin d’indications sur le choix des outils, les plages de temps ou les curseurs ; elle ne remplace pas les schémas d’outils actuels du serveur.

## Exemples

- Liste mes enregistrements viaim récents avec leurs titres et leurs heures d’enregistrement.
- Trouve les enregistrements viaim que j’ai créés la semaine dernière, du plus ancien au plus récent.
- Recherche dans mes enregistrements une rétrospective de projet et lis le résumé d’IA existant.
- Trouve ma dernière réunion de projet et résume sa transcription et ses actions, en signalant les responsables et délais non précisés.
- Affiche les enregistrements viaim mis à jour le plus récemment, avec leur titre et leur heure de mise à jour.

## Confidentialité

Consultez la [politique de confidentialité de viaim](https://h.viaim.cn/pages/webstatic/viaim-privacy.html).

## Limites

- Le plugin lit uniquement les enregistrements, transcriptions et résumés existants. Il ne modifie, ne supprime et ne crée pas ces contenus.
- La connexion nécessite l’enregistrement dynamique du client OAuth et un retour navigateur sur l’ordinateur où s’exécute DSH.
- Le point de terminaison par défaut est `https://yun.viaim.cn/center/mcp`. Modifier `url` rend l’autorisation enregistrée incompatible avec le point de terminaison ; reconnectez le compte.
- Les résultats proviennent uniquement du compte viaim connecté. Les résultats vides sont affichés comme vides, pas comme une erreur.
