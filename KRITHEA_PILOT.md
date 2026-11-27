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
3. ✅ Cifrado configurado después de revisar el destino del `git push`.
4. ✅ Token de Claude Pro guardado como secret del repositorio QA.
5. ✅ Cuenta QA de Krithea creada con correo y contraseña, sin Google OAuth.
6. ✅ El mecanismo `type_secret.py` evita imprimir credenciales en comandos o reportes.
7. ✅ `KRITHEA_QA_EMAIL` y `KRITHEA_QA_PASSWORD` añadidos como secretos del repositorio.

## Primera ejecución

- Run: `45921423472`
- Fecha local: 26 de noviembre de 2026
- Resultado técnico: 4/4 perfiles completados.
- Evidencia: cifrada en GitHub y descifrada únicamente en el equipo de Krithea.
- Hallazgos principales: staging no presentó autenticación en contextos limpios; Traducir en vivo expuso errores técnicos de micrófono sin localizar.

En Windows, después de `gh run download`, los resultados se pueden descifrar sin depender del OpenSSL de MSYS:

```powershell
node scripts/collect_windows.mjs <enc_dir> <private_key.pem> <out_dir>
```
