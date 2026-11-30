# Creative Web Lab

- Se incorporaron cinco capítulos al portafolio existente: mirada creativa, seis áreas de práctica, trayectoria, proceso y formación.
- Los módulos de práctica reutilizan imágenes del portafolio y se abren con teclado o toque. El manifiesto usa máscaras tipográficas y dos recorridos tienen líneas de progreso vinculadas al scroll. La preferencia de movimiento existente controla los efectos nuevos.
- La navegación suma Práctica y un índice de capítulos. La propuesta de proceso está marcada para validación de Laura.
- El build publica las imágenes antes embebidas como archivos locales con nombres derivados del contenido. Los bytes originales, las dimensiones, el orden y los datos de las 15 páginas se conservan. La portada del libro se deduplica.
- El HTML de producción pasó de 8,16 MB a aproximadamente 155 kB sin compresión. La cifra corresponde al documento, no al peso total transferido durante una visita.
- Implementación en `creative-lab.mjs`, `creative-lab/` y la integración al final de `build.mjs`. El código de los carruseles originales no se modificó.
