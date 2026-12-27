# Pruebas de combate

Una victoria frecuente no demuestra que el combate sea trivial. Medí también
qué le costó al grupo y averiguá qué factor explica las diferencias antes de
recomendar un ajuste.

## Elegí la comparación que responde a la pregunta

| Pregunta                               | Qué mantener fijo                   | Qué variar                            |
| -------------------------------------- | ----------------------------------- | ------------------------------------- |
| ¿Falla el perfil individual?           | Grupo, escenario y resto del bloque | Daño, precisión o un rasgo por vez    |
| ¿Está mal distribuido el presupuesto?  | Rango y Puntos de Perfil (PPF)      | Inversión entre capacidades           |
| ¿Influye la composición enemiga?       | Grupo y Puntos de Amenaza (PA)      | Mezcla de enemigos y luego cantidad   |
| ¿El coste en PA representa el peligro? | Coste y función comparables         | Sustituciones en varias composiciones |
| ¿Influye el grupo?                     | Encuentro y PP promedio             | Perfil de los PJ                      |
| ¿Influye la especialización?           | Encuentro, perfil y PP por PJ       | Destino de la inversión               |

Fijá posición inicial, terreno, tácticas y recursos al comienzo. Si cambian
varias cosas juntas, el contraste sirve para detectar una señal, no para
atribuirla a una causa. Repetí con los [perfiles de prueba](perfiles-de-prueba.md)
y separá [grupos de enemigos](composicion-de-encuentros.md) de [jefes](jefes.md).

## Cuatro resultados por escenario y perfil

1. **Victoria:** proporción de combates en que los PJ cumplen el objetivo.
   Definí antes cómo cuentan retirada, empate y límite de rondas.
2. **Caídas:** proporción de combates en que al menos un PJ llega a 0 PS,
   aunque se recupere. Contá cada combate una vez. No equivale a mortalidad.
3. **Duración:** rondas medias hasta el desenlace. Indicá si hubo combates
   truncados y cómo se incluyeron.
4. **Desgaste:** fracción de Salud del grupo perdida. Declará denominador y
   tratamiento de curación y PS temporales. Por ejemplo, con Salud inicial
   completa, medí la pérdida neta de PS reales dividida por la Salud máxima
   total. Si interesa el daño acumulado antes de curar, informalo aparte.

Usá la misma definición en ambas variantes. Si suben las caídas sin cambiar
las victorias, revisá concentración de daño, rescates y recursos gastados
antes de concluir que falta dificultad.

## De la simulación a la mesa

Registrá versión de las fuentes, fichas, decisiones tácticas y supuestos. Para
Monte Carlo, informá semilla, iteraciones **por escenario** e incertidumbre.
Si usás una simplificación, indicá qué hipótesis todavía se puede contrastar.

El estudio del 18 de noviembre de 2026 informó 71.550 simulaciones en total.
Usó fichas parciales y no representó por completo posición, cobertura, cartas,
decisiones tácticas, defensas ni desgaste entre encuentros. No extrapoles sus
porcentajes a una mesa actual, especialmente en R4–R5. Para validar una señal,
repetí el contraste en mesa con los factores omitidos que podrían invertirlo y
registrá qué decisiones cambiaron el resultado.

**Fuentes:** `ARCANA_criterios_de_balance_fuera_del_manual.md`, §§ 1, 3, 7 y 8;
[Jugador, Heridas y caer Moribundo](../../../../static/docs/player.md#heridas-y-caer-moribundo).
