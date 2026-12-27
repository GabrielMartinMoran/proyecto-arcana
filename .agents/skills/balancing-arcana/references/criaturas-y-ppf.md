# Criaturas y PPF

Los Puntos de Perfil (PPF) pagan las capacidades del bloque base. Los Puntos
de Amenaza (PA) miden el coste de incluirlo en un encuentro. Una criatura puede
respetar su presupuesto y rendir de forma muy distinta según sus aliados.

## Habilidades con Ventaja por rango

Al diseñar una criatura, elegí las habilidades con Ventaja según su naturaleza,
experiencia y función. Usá estas cantidades como **referencias, no como mínimos
ni máximos**: R1 **0–3**, R2 **1–3**, R3 **2–4**, R4 **2–5**, R5 **3–5** y
R6 **3–6**. A diferencia de los techos de atributos, salir del intervalo no
invalida el perfil. No agregues ni quites habilidades solo para encajar en él.

El 26 de diciembre de 2026 se amplió la referencia de R4 de 2–4 a 2–5 para
dar cabida a perfiles más versátiles sin elevar el extremo inferior.

El criterio del 26 de diciembre de 2026 sustituye la compra de habilidades
adicionales por cantidad: la amplitud de las competencias no mide por sí sola
la amenaza en combate. Evaluá el efecto táctico específico, no la cantidad de
habilidades. Por ejemplo, distinguí la Ventaja en Sigilo del
[Ratero](../../../../static/docs/bestiary/ratero-de-los-bajos-fondos.yml) de
su capacidad de esconderse como Interacción. Este criterio no se extiende a
la Ventaja en ataques o Tiradas de Salvación.

## Diagnóstico individual

Identificá su función y qué le impide cumplirla. ¿Falla al atacar, impacta pero
no supera la Mitigación, cae antes de actuar o nunca puede usar su rasgo?
Comprobá si ocurre aislada, en una [composición concreta](composicion-de-encuentros.md)
o solo frente a un [perfil de PJ](perfiles-de-prueba.md).

Compará tres variantes:

1. **Base:** reconstruí la inversión con la tabla actual del rango.
2. **Inversión adicional:** cambiá solo la variable sospechosa y calculá el coste
   marginal. Si excede el presupuesto o una cota, identificá la variante como
   experimental, no como un bloque válido.
3. **Reasignación:** financiá el cambio reduciendo otra capacidad. Conservá los
   PPF totales y respetá las cotas. Si tocás un Arsenal Versátil, recalculá el
   grupo entero: al quitar la opción más cara, otra puede pasar a coste completo.

Para valorar la ofensiva estándar de un objetivo, sumá la producción de tres
rondas representativas y dividí por tres antes de redondear hacia abajo.
Incluí todos los ataques de la Acción, daño persistente, bonos condicionales
y Reacciones ofensivas propias según su frecuencia. Excluí lo aportado solo
por [Mejoras de Jefe](jefes.md). Medí aparte cuánto daño llega a los PJ.

## Sensibilidad del Mordisco del Lobo

El [Lobo actual](../../../../static/docs/bestiary/lobo.yml) es R2 y su Mordisco
inflige `1d6` perforante. Para aislar la sensibilidad, mantené precisión, rasgos
y cantidad de atacantes. Si solo se cuenta un mordisco por ronda:

- `1d6`: media 3,5 → 3 en la tabla R2, tramo base de 0 PPF.
- `1d6+2`: media 5,5 → 5, tramo de 1 PPF.
- `1d6+4`: media 7,5 → 7, tramo de 2 PPF.

En la prueba histórica de once lobos, pasar de `1d6` a `1d6+2` redujo las
victorias del grupo equilibrado especializado de 95,6 % a 40,2 %; del marcial,
de 93,6 % a 28,4 %; y del místico, de 56,4 % a 3,3 %. Es una señal de
amplificación con muchos atacantes. **Ninguna variante es un cambio adoptado**
ni justifica aumentar el daño o los PPF de todo R2.

## Prueba acotada de supervivencia

Para estudiar cuánto aporta la Salud, compará un perfil legal por rango (R1–R6)
con otro que cambie el rasgo táctico más caro por Salud. Si no se puede invertir
el ahorro real sin superar la cota, elegí otro perfil o declaralo no comparable.
Usá cuatro atacantes, tres rondas y el mismo patrón de ataques. Medí supervivencia
y Salud restante. Anotá qué oportunidad táctica se pierde.

El ensayo original informó 200.000 iteraciones por escenario, sin curación,
control, cobertura, tácticas especiales ni mejoras de jefe. Aísla resistencia,
no el valor completo del rasgo sacrificado. Repetí después en una situación
donde el rasgo sí pueda influir antes de recomendar el intercambio.

**Fuentes:** documento de criterios §§ 5 y 8; [DJ, Diseño Avanzado de Criaturas](../../../../static/docs/gm.md#7-diseño-avanzado-de-criaturas),
[Daño Promedio por Ronda](../../../../static/docs/gm.md#daño-promedio-por-ronda)
y [Coste del Arsenal](../../../../static/docs/gm.md#coste-del-arsenal).
