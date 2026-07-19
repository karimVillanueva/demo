# TechPulse Landing Demo

Landing ficticia construida con Next.js App Router, TypeScript, Tailwind CSS y una capa server-side preparada para PostgREST.

## Funcionalidad

- Catálogo visual con productos de distintas categorías.
- Registro del producto seleccionado mediante `/api/track-click`.
- Cookie seudónima `HttpOnly`, `SameSite=Lax` y `Secure` en producción.
- Consentimiento previo para analítica; rechazo sin bloqueo del sitio.
- PostgREST aislado en el servidor: URL y token nunca llegan al navegador.
- Validación Zod, lista permitida de productos, comprobación de origen, límite básico de solicitudes y timeout.
- IP opcionalmente convertida a HMAC-SHA256; nunca se almacena en texto plano.
- Chat ficticio listo para reemplazarse por un chatbot real.
- Cabeceras CSP, anti-framing, permisos restrictivos y reducción de metadatos.

## Instalación

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:3000`.

## Conectar PostgREST

1. Ejecuta `sql/schema.sql` en PostgreSQL.
2. Crea un rol con permiso **solo de INSERT** sobre `product_interactions`.
3. Configura un JWT de servicio de alcance mínimo en PostgREST.
4. Completa `.env.local`:

```env
POSTGREST_URL=https://tu-postgrest.example.com
POSTGREST_SERVICE_TOKEN=tu_jwt_restringido
POSTGREST_PRODUCT_EVENTS_RESOURCE=product_interactions
IP_HASH_SALT=secreto_aleatorio_largo
```

La función `lib/postgrest.ts` es el único adaptador que debe cambiar si después se usa Supabase, una API propia u otro backend.

## Datos almacenados

Con consentimiento: UUID aleatorio del navegador, producto, categoría, fecha, ruta, referer limitado, user-agent limitado, hash opcional de IP, versión de consentimiento y entorno. No se solicita nombre, correo, teléfono ni ubicación precisa.

## Recomendaciones antes de producción

- Sustituir el rate limiter en memoria por Redis/Upstash o control en el gateway.
- Configurar retención automática y borrado de eventos antiguos.
- Publicar aviso de privacidad completo, responsable del tratamiento, finalidad, base legal, derechos y canal de contacto.
- Implementar endpoint autenticado de supresión/exportación si el producto permite vincular el UUID con una persona.
- Rotar tokens y secretos; usar Secret Manager del proveedor de nube.
- Aplicar RLS/privilegios en PostgreSQL y no exponer tablas sensibles.
- Añadir observabilidad sin registrar payloads ni cookies.
- Realizar SAST, revisión de dependencias y pruebas DAST antes del lanzamiento.

## Pruebas

```bash
npm test
npm run lint
npm run build
```

## Nota legal

Los textos incluidos son informativos para una demo y no sustituyen asesoría legal. GDPR/RGPD puede requerir ajustes según responsable, país, finalidad, proveedores y transferencias internacionales.
"# demo" 
