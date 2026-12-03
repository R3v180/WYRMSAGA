# 06 · Sagas, cartas, héroes, hechizos y reliquias

Arte: cada `id` = PNG en `Arte_ChatGPT/salida/...`. Números v1 equilibrables; las simulaciones del doc 17 los ajustan y se anotan en INFORME.

## 1. Sagas
| Prefijo | Saga | Keyword | Dragón jefe |
|---|---|---|---|
| BRA | Casa Brasa | Ardor | Ignarax |
| ESC | Orden Escarcha | Helada | Glaciarion |
| ESP | Pacto Espina | Brote | Verdaroth |
| TOR | Cónclave Tormenta | Cadena | Tempestrix |
| OSA | Legión Osaria | Eco | Morthadar |
| ORO | Gremio Áureo | Botín | Aurumbra |
| NEU | Neutrales | — | — |
| FIN | Final | — | Eclipsa |

### Keywords (niveles 2 / 4 / 6 cartas de saga)
| Keyword | 2 | 4 | 6 |
|---|---|---|---|
| Ardor | +1 quemadura al golpear | quemadura hace 1 extra | al ser herido +2 ATQ este combate |
| Helada | primer salto rival +0,4 s delay | +0,8 s | 1 rival empieza congelado 1 turno |
| Brote | +4 PV a todos de la saga | +8 PV | al inicio de combate +1 ATQ |
| Cadena | 25% del daño rebota a otro | 40% | rebota 2 veces al 25% |
| Eco | Eco del caído al 60% | dos ecos posibles | Eco también al 2º muerto |
| Botín | +1 oro al ganar | +1 al vender en esta tienda | 10% chance de no gastar reroll |

## 2. Criaturas — Casa Brasa (`cards/BRA/`)
| ID | Nombre | Rareza | Coste | ATQ | PV | Rol | Habilidad |
|---|---|---|---|---|---|---|---|
| BRA_C01 | Imp de Ceniza | C | 3 | 2 | 3 | DPS | Al morir: 1 daño al enemigo más cercano |
| BRA_C02 | Salamandra de Lava | C | 3 | 1 | 5 | Tanque | Al ser golpeada: 1 quemadura al atacante |
| BRA_C03 | Lancero Brasero | R | 4 | 4 | 4 | DPS | Primer salto: +2 ATQ |
| BRA_C04 | Forjador | R | 4 | 3 | 6 | Pesada | Empuje; onda 25% |
| BRA_C05 | Piromante | E | 5 | 5 | 5 | Soporte | Da +1 ATQ a aliados adyacentes |
| BRA_C06 | Sabueso Volcánico | E | 5 | 6 | 5 | DPS | Salta al de menos PV |
| BRA_C07 | Comandante Brasa | E | 5 | 4 | 8 | Tanque | Aliados Brasa +1 ATQ |
| BRA_C08 | Dragón Joven Brasa | D | 6 | 8 | 10 | Pesada | Aliento: 3 daño a 2 objetivos |

## 3. Orden Escarcha (`cards/ESC/`)
| ID | Nombre | R | € | ATQ | PV | Rol | Habilidad |
|---|---|---|---|---|---|---|---|
| ESC_C01 | Búho de Nieve | C | 3 | 2 | 3 | Soporte | Retrasa 0,3 s al que golpea |
| ESC_C02 | Zorro Ártico | C | 3 | 3 | 3 | DPS | Si inicia, +1 ATQ |
| ESC_C03 | Centinela de Escarcha | R | 4 | 2 | 7 | Tanque | Escudo 2 al entrar |
| ESC_C04 | Cazador Yeti | R | 4 | 5 | 5 | Pesada | Empuje |
| ESC_C05 | Arquera Blanca | E | 5 | 5 | 4 | DPS | Ignora 1 de armadura/escudo |
| ESC_C06 | Lobo Glacial | E | 5 | 6 | 6 | DPS | Helada al impactar |
| ESC_C07 | Dama del Invierno | E | 5 | 3 | 7 | Soporte | Congela 1 enemigo 1 turno al entrar |
| ESC_C08 | Dragón Joven Escarcha | D | 6 | 7 | 11 | Pesada | Aliento: ralentiza a todos |

## 4. Pacto Espina (`cards/ESP/`)
| ID | Nombre | R | € | ATQ | PV | Rol | Habilidad |
|---|---|---|---|---|---|---|---|
| ESP_C01 | Brote Vivo | C | 3 | 1 | 4 | Soporte | +2 PV a un aliado al entrar |
| ESP_C02 | Espíritu Ciervo | C | 3 | 2 | 4 | Soporte | Cura 2 al aliado más herido tras su salto |
| ESP_C03 | Druida Errante | R | 4 | 3 | 5 | Soporte | Brote: +3 PV a sagas Espina |
| ESP_C04 | Jabalí de Espinas | R | 4 | 4 | 6 | Pesada | Refleja 1 |
| ESP_C05 | Guardián Roble | E | 5 | 3 | 10 | Tanque | Taunt: prioriza ataques |
| ESP_C06 | Cazadora Espina | E | 5 | 6 | 5 | DPS | +2 vs enemigos heridos |
| ESP_C07 | Hidra del Pantano | E | 5 | 5 | 8 | Pesada | Al morir: deja 2 PV de brote |
| ESP_C08 | Dragón Joven Espina | D | 6 | 7 | 12 | Tanque | Invoca brote 2/3 |

## 5. Cónclave Tormenta (`cards/TOR/`)
| ID | Nombre | R | € | ATQ | PV | Rol | Habilidad |
|---|---|---|---|---|---|---|---|
| TOR_C01 | Duende Nube | C | 3 | 2 | 2 | DPS | Cadena 50% a 1 daño |
| TOR_C02 | Gato Chispa | C | 3 | 3 | 3 | DPS | Primer golpe +1 |
| TOR_C03 | Aprendiz Tormenta | R | 4 | 3 | 4 | Soporte | +1 iniciativa a adyacentes |
| TOR_C04 | Halcón Trueno | R | 4 | 5 | 3 | DPS | Salta primero entre iguales |
| TOR_C05 | Hechicera Arco | E | 5 | 5 | 5 | DPS | Cadena 40% |
| TOR_C06 | Gólem de Tormenta | E | 5 | 4 | 9 | Pesada | Inmune a empuje |
| TOR_C07 | Archimago | E | 5 | 6 | 6 | Soporte | Todos Tormenta +1 cadena |
| TOR_C08 | Dragón Joven Tormenta | D | 6 | 8 | 9 | DPS | Rayo a 3 objetivos 4/3/2 |

## 6. Legión Osaria (`cards/OSA/`)
| ID | Nombre | R | € | ATQ | PV | Rol | Habilidad |
|---|---|---|---|---|---|---|---|
| OSA_C01 | Rata Ósea | C | 3 | 2 | 2 | DPS | Al morir: +1 ATQ a un aliado |
| OSA_C02 | Fantasma Linterna | C | 3 | 1 | 4 | Soporte | Escudo 1 a aliado |
| OSA_C03 | Soldado de Hueso | R | 4 | 3 | 6 | Tanque | Eco propio al 40% |
| OSA_C04 | Guardián de Tumbas | R | 4 | 3 | 5 | Soporte | Mejora Eco del caído +10% |
| OSA_C05 | Banshee | E | 5 | 4 | 5 | DPS | Silencia pasiva enemiga 1 salto |
| OSA_C06 | Corcel Óseo | E | 5 | 6 | 6 | Pesada | Empuje |
| OSA_C07 | Reina Liche | E | 5 | 5 | 7 | Soporte | Revive 1 aliado común a 1 PV 1 vez |
| OSA_C08 | Dragón Joven Osario | D | 6 | 7 | 10 | Pesada | Aliento espectral + Eco |

## 7. Gremio Áureo (`cards/ORO/`)
| ID | Nombre | R | € | ATQ | PV | Rol | Habilidad |
|---|---|---|---|---|---|---|---|
| ORO_C01 | Carterista | C | 3 | 2 | 2 | DPS | +1 oro si sobrevive al combate |
| ORO_C02 | Lagarto de Carga | C | 3 | 1 | 5 | Tanque | Al vender: +1 extra |
| ORO_C03 | Goblin Bombardero | R | 4 | 5 | 3 | DPS | 2 daño a vecinos al morir |
| ORO_C04 | Guardia de Caravana | R | 4 | 3 | 7 | Tanque | Escudo 2 |
| ORO_C05 | Zorro Mercader | E | 5 | 4 | 5 | Soporte | Tienda: 1 carta a −1 coste próxima |
| ORO_C06 | Capitán Mercenario | E | 5 | 6 | 6 | Pesada | +2 ATQ si tienes ≥10 oro |
| ORO_C07 | Maestra del Gremio | E | 5 | 4 | 7 | Soporte | +1 interés máximo |
| ORO_C08 | Dragón Joven Áureo | D | 6 | 7 | 10 | Pesada | Roba 2 oro al matar |

## 8. Neutrales (`cards/NEU/`)
| ID | Nombre | R | € | ATQ | PV | Rol | Habilidad |
|---|---|---|---|---|---|---|---|
| NEU_C01 | Bardo Errante | C | 3 | 2 | 3 | Soporte | +1 ATQ a un aliado aleatorio |
| NEU_C02 | Espadachín Viajero | R | 4 | 5 | 4 | DPS | Contraataque 1 |
| NEU_C03 | Gnomo Herbolario | R | 4 | 2 | 5 | Soporte | Cura 3 |
| NEU_C04 | Gárgola | E | 5 | 3 | 9 | Tanque | Primer golpe recibido −2 |
| NEU_C05 | Grifo | E | 5 | 6 | 6 | DPS | Vuela: puede marcar trasera |
| NEU_C06 | Veterano Mata-dragones | E | 5 | 5 | 7 | Pesada | +3 ATQ vs jefes Cacería |

## 9. Héroes (`heroes/<SAGA>/`)
Cada héroe: pasiva + activa (1 maná de intervención = 1 uso/combate salvo nota).

| ID | Nombre | Pasiva | Activa (Intervención) |
|---|---|---|---|
| BRA_H1 | Kaelith Forjajama | Brasa +1 ATQ | 4 daño en área pequeña |
| BRA_H2 | Rhogar Brazaceniza | Pesadas +empuje | Escudo 4 a un aliado |
| ESC_H1 | Sylvara Cuervoblanco | Primer enemigo −1 inici | Congela 1 |
| ESC_H2 | Ormund Ventisca | Tanques +2 PV | Escudo 3 fila delantera |
| ESP_H1 | Tamsin Raíznegra | Curas +1 | Cura 5 a uno |
| ESP_H2 | Fenrick Espina | +1 oro si ganas Cacería | Invoca brote 2/4 |
| TOR_H1 | Isolde Clamatormentas | Cadena +10% | Rayo 6 a uno |
| TOR_H2 | Magister Valdrik | Reroll primera vez −1 | +1 salto extra a un aliado |
| OSA_H1 | Mordecai Guardatumba | Eco +15% | Revivir 1 a 2 PV |
| OSA_H2 | Lysandra Velada | Fantasmas/soportes +1 ATQ | Miedo: enemigo no salta 1 vez |
| ORO_H1 | Grizzlebolt | +1 oro ingreso | Duplica interés esta ronda |
| ORO_H2 | Capitana Vesper | +2 ATQ si ≥8 oro | Roba 1 carta de la tienda gratis |

## 10. Hechizos (`spells/`) — modo Intervención / recompensas
Coste en **maná de combate** (empiezas con 2; +1 cada Cacería ganada en la partida, máx 4).

| ID | Nombre | Coste | Efecto |
|---|---|---|---|
| SPL_01 | Bola de Fuego | 2 | 5 daño a uno |
| SPL_02 | Nova de Escarcha | 2 | Ralentiza a todos 0,5 s |
| SPL_03 | Flor Sanadora | 1 | Cura 4 |
| SPL_04 | Cadena de Rayos | 2 | 3/2/1 a tres |
| SPL_05 | Invocar Espíritus | 2 | Eco inmediato 3 daño |
| SPL_06 | Lluvia de Oro | 1 | +2 oro (fin de combate) |
| SPL_07 | Escudo de Luz | 1 | Escudo 5 |
| SPL_08 | Meteorito | 3 | 8 daño a uno |
| SPL_09 | Distorsión | 2 | Un aliado salta ya |
| SPL_10 | Niebla Venenosa | 2 | 2 daño + 2 al inicio próximo salto enemigo |
| SPL_11 | Grito de Guerra | 1 | +2 ATQ todos 1 salto |
| SPL_12 | Llamada del Dragón | 3 | +4 ATQ a un Dragón joven 1 salto |

## 11. Reliquias (`relics/`) — pasivas de run / metajuego Cacería
Una reliquia equipada por partida (elegida al inicio o tras primera Cacería).

| ID | Nombre | Efecto |
|---|---|---|
| REL_01 | Collar de Diente | +1 ATQ a Dragones jóvenes |
| REL_02 | Reloj de Arena | +1 pin de tienda |
| REL_03 | Corona Doblada | +2 PV héroe-aura (todos +1 PV) |
| REL_04 | Tomo Ancestral | 1 hechizo cuesta −1 (mín 1) |
| REL_05 | Cuerno de Guerra | Primer salto aliado +2 ATQ |
| REL_06 | Linterna Eterna | Revela rareza del altillo siempre (ya visible) + altillo −1 coste inicial |
| REL_07 | Espejo Serpiente | Copia keyword nivel 2 con solo 3 cartas de saga |
| REL_08 | Saco Rebosante | +2 oro inicial |
| REL_09 | Corazón de Cristal | Una vez: sobrevive a 0 PV con 1 |
| REL_10 | Anillo Ojo-Dragón | +3 daño en Cacería a la parte marcada |
| REL_11 | Guantelete | Pesadas +1 ATQ |
| REL_12 | Pluma de Tinta | +1 reroll gratis por partida |

## 12. Campos y jefes (arte)
- Campos: `fields/<SAGA>_F1.png` y `FIN_F1.png`
- Jefes: `bosses/<SAGA>/<SAGA>_B1..B4.png`
