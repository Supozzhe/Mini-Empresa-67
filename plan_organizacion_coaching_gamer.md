# Plan de Organización y Lanzamiento: Marketplace de Coaching Gamer

Este documento establece la visión general, hoja de ruta por fases, arquitectura sugerida y plan de acción paso a paso para construir un marketplace escalable de coaching para videojuegos.

---

## 1. Definición del Modelo de Usuarios

El marketplace conecta dos tipos de usuarios clave con necesidades bien definidas:

```mermaid
graph LR
    subgraph Marketplace ["Plataforma Gamer Coaching"]
        A[Gamer / Estudiante] -->|1. Busca por Juego y Rango| B(Catálogo de Coaches)
        B -->|2. Elige Perfil y Horario| C(Reserva & Pago)
        C -->|3. Sesión 1 a 1| D[Coach / Mentor]
        D -->|4. Recibe Pago + Feedback| A
    end
```

| Rol | Objetivos Principales | Funcionalidades Requeridas |
| :--- | :--- | :--- |
| **Gamer (Cliente)** | Subir de rango, aprender mecánicas/estrategias, recibir análisis de sus partidas (VOD reviews). | Buscador por juego/rango/precio, calendario de disponibilidad, pasarela de pago seguro y sistema de reseñas. |
| **Coach (Mentor)** | Monetizar sus conocimientos gaming, promocionar su marca personal, gestionar sus horarios. | Perfil público personalizable, verificación de rango, calendario interactivo, panel de ingresos y retiros. |

---

## 2. Análisis de Competencia y Matriz de Diferenciación (Enfoque Perú)

Para destacar frente a los actores actuales del mercado, analizamos sus fortalezas y debilidades y cómo nuestra plataforma marcará la diferencia:

| Competidor | Modelo / Tipo | Puntos Débiles / Fricción | Nuestra Ventaja Diferenciadora (Perú First) |
| :--- | :--- | :--- | :--- |
| **Bettergamer** | Marketplace Global de Coaching | Precios altos en USD, requiere tarjetas internacionales, sin enfoque en servidores LATAM. | **Pagos Locales en Soles (PEN)** vía **Yape, Plin** y Culqi. Precios competitivos y selección por servidores localizados (LAN/LAS/NA/BR). |
| **Fiverr** | Marketplace Generalista de Servicios | Genérico, sin herramientas gaming (VOD review, verificación de rango, horarios por servidor). | **Especialización 100% Gamer**: Integración de perfiles con rango verificado, revisión de partidas y agenda optimizada para partidas. |
| **BuyBoosting / G3mpire** | Servicios de Elo-Boosting (Subida de cuentas) | **Riesgo de baneo** por violar términos de Riot/Valve (account sharing), genera mala reputación. | **100% Coaching Ético y Legal**: Formación real 1 a 1, VOD reviews y Duo-Queue pedagógico (aprender jugando juntos sin arriesgar la cuenta). |

> [!IMPORTANT]
> **Propuesta de Valor Clave para Perú:**
> 1. **Cero Fricción Financiera:** Integración nativa de **Yape y Plin**, eliminando la necesidad de tarjetas de crédito o PayPal para jóvenes peruanos.
> 2. **Comunidad e Identidad Local:** Coaches de alto rango reconocidos en la escena peruana/LATAM (Radiant en Valorant, Challenger en LoL, Inmortal en Dota 2 / CS2).
> 3. **Transparencia y Seguridad:** Garantía de pago retenido hasta completar la sesión de coaching.

---

## 3. Hoja de Ruta del Proyecto (Desarrollo por Fases)

Para minimizar el riesgo inicial y lanzar al mercado rápido, el desarrollo se divide en **4 fases progresivas**:

```mermaid
timeline
    title Hoja de Ruta de Desarrollo
    Fase 1 (Semana 1-3) : MVP & Catálogo : Landing page : Perfiles de coaches : Buscador y filtros : Contacto/Registro inicial
    Fase 2 (Semana 4-6) : Transacciones & Reservas : Calendario interactivo : Pasarela de pagos (Stripe) : Confirmaciones automáticas
    Fase 3 (Semana 7-9) : Experiencia & Retención : Chat en tiempo real : Sistema de reseñas verificadas : Dashboard de usuario/coach
    Fase 4 (Semana 10+) : Escala & Automatización : Clases grupales : Integración con APIs de juegos (Riot, Steam) : Programa de referidos
```

---

## 4. Arquitectura y Stack Tecnológico Sugerido

Se recomienda una pila tecnológica moderna, ágil y optimizada para posicionamiento en motores de búsqueda (SEO) y rendimiento visual:

- **Frontend:** **Next.js (React)** — Carga ultrarrápida y SEO optimizado para atraer jugadores buscando términos como *"coach de Valorant Perú"*.
- **Diseño & Estilos:** **Vanilla CSS** con variables y estética *Dark Mode / Neón Gaming* (estilo Discord o Twitch).
- **Base de Datos & Backend:** **Supabase (PostgreSQL)** — Autenticación, base de datos relacional robusta y almacenamiento de capturas de pantalla/avatares.
- **Pasarela de Pagos Locales & Globales:** **Yape / Plin / Culqi / MercadoPago** (para Perú en Soles PEN) y **Stripe / PayPal** (para expansión internacional en USD).

---

## 5. Guía de Organización Paso a Paso (Desde 0)

### Paso 1: Enfoque Inicial de Mercado (Nicho)
No intentes abarcar todos los juegos al inicio. Elige **2 o 3 videojuegos competitivos clave** con alta comunidad activa:
- *Valorant* (FPS)
- *League of Legends* (MOBA)
- *Counter-Strike 2* (FPS)

### Paso 2: Diseño de la Identidad Visual y UI
- Adoptar una paleta de colores oscura (`#0B0E14` fondo, `#7C3AED` morado neón, `#06B6D4` cian eléctrico).
- Crear un flujo de navegación limpio: **Explorar $\rightarrow$ Seleccionar Coach $\rightarrow$ Reservar $\rightarrow$ Jugar**.

### Paso 3: Reclutamiento de Coaches Semilla
Antes de promocionar a los jugadores, necesitas oferta de calidad:
- Contactar a 10-15 jugadores de alto rango en comunidades (Discord, Reddit, X/Twitter).
- Ofrecerles registro anticipado sin comisiones durante las primeras semanas.

### Paso 4: Construcción del MVP
- Crear la Landing Page informativa y el catálogo dinámico de coaches.
- Implementar formularios de reserva iniciales.

---

## 6. Próximas Acciones Recomendadas

> [!TIP]
> **¿Por dónde empezamos hoy?**
> 1. Validar los 3 juegos principales para el lanzamiento.
> 2. Inicializar la estructura base del proyecto web con Next.js y el diseño visual neón/gaming.
> 3. Diseñar la pantalla principal (Landing Page) y la tarjeta de perfil de los coaches.
