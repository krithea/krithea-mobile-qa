# Krithea · piloto mobile-agent-testers

- Upstream fijado: `pierridotite/mobile-agent-testers@3e4c9797453ae5662dec5fa00eb91569814b39a2`
- Objetivo inicial: auditoría web móvil de `https://krithea-staging.netlify.app`
- Brief: `briefs/krithea-web-pilot.md`
- Personas: `krithea_es_small,krithea_es_dark,krithea_es_motion,krithea_es_tablet`
- Plataformas nativas desactivadas en este piloto: `android_personas=none`, `ios_personas=none`
- Analítica bloqueada: PostHog y hosts predeterminados del proyecto.
- Datos permitidos: cuenta QA y fixtures sintéticos; nunca contenido real.

## Comando previsto

```bash
gh workflow run agent-testers.yml \
  -f android_personas=none \
  -f ios_personas=none \
  -f web_personas=krithea_es_small,krithea_es_dark,krithea_es_motion,krithea_es_tablet \
  -f web_url=https://krithea-staging.netlify.app \
  -f brief=briefs/krithea-web-pilot.md \
  -f model=haiku \
  -f record_video=true
```

## Pendientes antes de ejecutar

1. ✅ Instalar y autenticar GitHub CLI.
2. ✅ Crear `krithea/krithea-mobile-qa`; no contiene el código fuente de Krithea.
3. Ejecutar el setup de cifrado solo después de revisar el destino del `git push`.
4. Guardar un token de Claude/Anthropic como secret del repositorio QA.
5. Crear una cuenta QA de Krithea con correo y contraseña, sin Google OAuth.
6. ✅ El mecanismo `type_secret.py` evita imprimir credenciales en comandos o reportes.
7. Añadir `KRITHEA_QA_EMAIL` y `KRITHEA_QA_PASSWORD` como secretos del repositorio.
