---
name: balancing-arcana
description: >-
  Consultá y mantené los criterios de diseño y balance acordados para ARCANA.
  Usá esta skill al diseñar, comparar, simular o ajustar mecánicas, cartas,
  arquetipos, linajes, dotes, criaturas, encuentros, objetos o progresión,
  y al adoptar, revisar o recordar un criterio, aunque no se mencione la skill.
---

# Criterios de balance de ARCANA

Esta es la memoria de diseño del juego. Explica cómo evaluar una decisión y
por qué se adoptó un criterio. Para saber qué dice hoy una regla, consultá
`arcana-reference` y la fuente correspondiente en `static/docs/`.

Las referencias que citan el «documento de criterios» parten de
`ARCANA_criterios_de_balance_fuera_del_manual.md` (Playtest 10 y estudios
posteriores). Los métodos se contrastaron con el contenido del proyecto el
26 de diciembre de 2026. Los porcentajes históricos no se recalcularon:
verificá las fichas y reglas actuales antes de repetir un escenario.

## Cómo consultar

1. Identificá en el índice los temas que afectan la decisión. Leé las referencias
   pertinentes, incluidas las transversales. Las rutas son relativas a esta skill.
2. Comprobá que el caso encaje en el alcance del criterio y revisá sus excepciones.
   Citá el tópico y la sección al explicar cómo influyeron en tu recomendación.
3. Si falta un criterio, decí «no hay un criterio registrado» en vez de asumir
   que nunca se discutió. Podés proponer uno sin presentarlo como un acuerdo.
   Si difiere de la regla publicada, explicá la diferencia sin cambiar la regla.

## Cómo registrar un acuerdo

Registrá solo criterios reutilizables que el usuario haya adoptado explícitamente.
Ese acuerdo autoriza actualizar esta memoria, no los manuales ni el contenido del
juego. Ante dudas sobre el alcance, consultá antes de escribir.

- Buscá por concepto y sinónimos. Actualizá el tópico existente o creá
  `references/<topico-en-kebab-case>.md` si el asunto es nuevo. Agrupá los
  criterios afines bajo títulos propios. Evitá duplicados y archivos vacíos.
- Para cada criterio, indicá **qué evaluar, cuándo aplica y por qué**. Añadí
  método, unidades, supuestos, evidencia, ejemplos o excepciones si ayudan a
  aplicarlo. Distinguí los resultados experimentales del acuerdo que sustentan.
- Si contradice una decisión vigente, consultá si corresponde una excepción,
  una corrección o un reemplazo. Tras acordarlo, dejá una sola versión vigente
  y anotá brevemente la fecha, el criterio anterior y el motivo de la revisión.
- En el mismo cambio, mantené el índice por categorías, con un enlace relativo
  y una descripción breve por tópico. Enlazá temas relacionados desde las
  referencias. Verificá que todos los enlaces resuelvan, que cada tópico figure
  en el índice y que los criterios sigan en `references/`. Informá lo registrado.

## Índice por categoría

### Diseño general

- [Principios de diseño](references/principios-de-diseno.md): cómo evaluar
  complejidad, agencia y asimetrías, y elegir la intervención más pequeña.

### Personajes y cartas

- [Cartas y beneficios](references/cartas-y-beneficios.md): separar adquisición,
  acceso y poder disponible; comparar arquetipos sin contar dos veces una ventaja.
- [Perfiles de prueba](references/perfiles-de-prueba.md): armar grupos mixtos,
  marciales y místicos y contrastar progresión gradual con especialización.

### Combate

- [Pruebas de combate](references/pruebas-de-combate.md): aislar causas, medir
  victoria, caídas, duración y desgaste, y contrastar simulaciones con la mesa.
- [Composición de encuentros](references/composicion-de-encuentros.md): comparar
  amenazas a igual PA e interpretar el caso de los lobos y los matones.
- [Jefes](references/jefes.md): probar mejoras, respuestas al control y letalidad
  sin confundir el perfil base con el coste del encuentro.
- [Criaturas y PPF](references/criaturas-y-ppf.md): orientar las habilidades con
  Ventaja por rango, distinguir falta de presupuesto de mala distribución y
  probar cambios de daño, Salud y rasgos tácticos.
