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

## 2. Lista Detallada de Componentes y Pantallas de la Página Web

A continuación se detalla exactamente cada sección, pantalla y funcionalidad que tendrá la plataforma para ambos tipos de usuario.

### A. Vista Pública y Landing Page (Para todos los visitantes)
- [ ] **Navegación / Header:**
  - Logo animado con estilo neón gaming.
  - Selector de Juegos (Valorant, LoL, Dota 2, CS2, Fortnite).
  - Buscador inteligente (por nombre de coach, campeón/agente o rango).
  - Badge de Pagos Perú (**Yape / Plin en Soles PEN**).
  - Botón "Postular como Coach" + Botón "Iniciar Sesión / Registro".
- [ ] **Hero Section (Portada Principal):**
  - Título principal enfocado en subir de rango con coaches peruanos/LATAM.
  - Botón de Llamado a la Acción (CTA): "Buscar mi Coach" y "Ver Coaches Disponibles".
  - Banner de confianza: Garantía de pago seguro + Logos de métodos de pago peruanos.
- [ ] **Catálogo de Juegos Destacados:**
  - Tarjetas interactivas por videojuego con contador de coaches activos.
- [ ] **Buscador y Catálogo Principal de Coaches:**
  - **Filtros Avanzados:**
    - Por Videojuego (*Valorant, League of Legends, Dota 2, CS2*).
    - Por Servidor / Región (*LAN, LAS, Brasil, NA*).
    - Por Rango del Coach (*Radiant, Challenger, Inmortal, Divine*).
    - Por Modalidad (*VOD Review / Análisis de partida grabada, Live Coaching 1v1, Duo Queue Educativo*).
    - Por Rango de Precio en Soles (ej. S/. 15 - S/. 80 / hora).
    - Por Calificación de estrellas (4.5+ estrellas).
  - **Tarjeta del Coach (Grid de resultados):**
    - Foto / Avatar + Insignia de Rango Verificado.
    - Nickname + Bandera de Perú / País.
    - Especialidades (ej. *"Main Duelista / Jett & Reyna"*).
    - Tarifa por hora en Soles (S/.) + Íconos de Yape/Plin aceptados.
    - Promedio de estrellas y número de alumnos atendidos.
    - Botones "Ver Perfil" y "Reservar Cita".
- [ ] **Sección "¿Cómo Funciona?" (3 Pasos Simples):**
  - 1. Selecciona tu coach e ingresa tus datos de juego.
  - 2. Agenda fecha/hora y paga rápido con Yape, Plin o tarjeta.
  - 3. Únete a la llamada de Discord/Meet con tu coach y aprende.
- [ ] **Sección de Testimonios y Casos de Éxito:**
  - Tarjetas de Gamers reales mostrando su subida de rango (capturas antes/después).
- [ ] **Footer / Pie de página:**
  - Enlaces legales (Términos de Servicio, Política de Privacidad, Libro de Reclamaciones Perú).
  - Redes sociales y enlace directo a la comunidad de Discord.

---

### B. Perfil Público del Coach (Detalle de Contratación)
- [x] **Encabezado del Perfil:**
  - Banner personalizado, foto, nick, rango actual e insignia simplificada `✅`.
  - Redes Sociales dinámicas (Twitch, YouTube, Kick, Instagram, Twitter, Discord, TikTok, Facebook) con íconos clickeables.
  - Bloque CTA con botón de reserva, precio desde Soles, y datos de `🗣️ Idiomas` y `🌐 Servidores`.
- [x] **Biografía y Trayectoria:**
  - Experiencia competitiva, logros en torneos peruanos/LATAM.
  - Vídeo corto de presentación (embed de YouTube/Twitch).
- [x] **Paquetes y Servicios Ofrecidos (Precios en Soles):**
  - **Opción 1:** VOD Review (Revisión de 1 partida grabada).
  - **Opción 2:** Live Coaching 1v1 (Coaching en vivo mientras juegas).
- [x] **Calendario Interactivo de Agenda:**
  - Selector de días y bloques de horas disponibles en tiempo real (hora de Lima).
- [x] **Sección de Reseñas & Sistema de Moderación:**
  - Comentarios, estrellas, rango alcanzado y respuesta pública del coach.
  - **Filtro de Lenguaje Inapropiado/Ofensivo:** Validación previa al envío para bloquear automáticamente cualquier término ofensivo.

---

### C. Flujo de Reserva y Checkout Local (Pagos en Perú)
- [x] **Paso 1 - Detalles del Pedido:**
  - Selector de modalidad de servicio: **VOD Review (S/. 20)** vs **Live Coaching 1v1 (S/. 35)**.
  - **Regla VOD Review:** Enlace a partida grabada es **OBLIGATORIO** y restringido **ÚNICAMENTE a enlaces de YouTube** (valida `youtube.com` o `youtu.be`). No requiere agendar horario.
  - **Regla Live Coaching 1v1:** Sin campo de VOD. Únicamente se solicita selección obligatoria de fecha/hora en el calendario.
  - Ingreso de Riot ID / Steam ID del Gamer + Correo electrónico obligatorios.
- [ ] **Paso 2 - Pasarela de Pago:**
  - **Opción Yape / Plin:** Generación de Código QR o Número registrado + subida/validación de comprobante de pago en Soles (PEN).
  - **Opción Tarjeta:** Pago en Soles con Débito/Crédito vía Culqi o MercadoPago.
- [ ] **Paso 3 - Confirmación de Reserva:**
  - Pantalla con resumen de la cita + **Acceso/Desbloqueo de Chat Interno en la web con el Coach** + Notificación enviada **únicamente por Correo Electrónico**.

---

- [x] **Rediseño del Navbar (Búsqueda Expandida & Menú Desplegable de Juegos):**
  - **Eliminación del Badge Yape/Plin:** Removido el elemento del header para una interfaz de navegación más limpia y enfocada.
  - **Barra de Búsqueda Ensanchada:** La caja de búsqueda (`Buscar coach, juego, agente o rango...`) ahora ocupa todo el espacio central del Navbar.
  - **Menú Desplegable al Pasar el Mouse (`🎮 Juegos ▾`):** Botón adyacente a la lupa que despliega un menú flotante con efecto *glassmorphism* al pasar el cursor, agrupando los 5 juegos principales (`🎯 Valorant`, `⚔️ League of Legends`, `🛡️ Dota 2`, `💥 CS2`, `🏗️ Fortnite`).
- [x] **Portal y Modal de Autenticación Formal de Coach (`CoachAuthModal`, `/coach/login` y `/coach/register`):**
  - **Autenticación Social (Google & Discord):** Acceso rápido con botones `🌐 Google` y `🎧 Discord` idéntico a la experiencia Gamer.
  - **Completado Obligatorio de Verificación Legal:** Tras iniciar sesión con Google/Discord, el sistema redirige automáticamente al coach al formulario de **Postulación & Verificación Formal**, precargando su nombre/correo del proveedor y exigiendo completitud de **DNI / Pasaporte**, **Teléfono WhatsApp (Yape/Plin)**, **Juego & Rango**, **Enlace Tracker.gg** y los **2 Checkboxes Legales (+18 y Términos)** antes de otorgar acceso.
  - **Verificación de Identidad Oficial:** Campo obligatorio de DNI / Pasaporte (Perú/LATAM) y teléfono WhatsApp de contacto para recepción de ingresos Yape/Plin.
  - **Acreditación de Rango y Tracker:** Selección de juego, rango acreditable (ej. *Radiant / Challenger / Immortal*) y enlace oficial de comprobación de rango (Tracker.gg / Riot API Profile).
  - **Requisitos de Contraseña Dinámicos:** El cuadro informativo `🔒 Requisitos de Contraseña para Coaches` ya **no aparece por defecto**, sino que se despliega dinámicamente únicamente cuando el usuario comienza a escribir su contraseña, manteniendo el formulario limpio.
  - **Flujo de Revisión Formal:** Pantalla de revisión de antecedentes encriptada por el equipo de GGCoach Perú con simulador de aprobación instantánea para acceder al Dashboard (`/coach/dashboard`).
  - **Distintivo en Panel:** Badge de `✓ Identity & Rank Verified` visible en el panel del coach tras la aprobación.
- [x] **Chat Directo:** Acceso al chat interno con el coach contratado desde cada sesión.
- [x] **Privacidad de Transacciones & Comprobantes:** Registro de comprobantes únicamente visible en el panel privado del usuario logueado.
- [x] **Muestra de Juegos de Interés & GamerTags Vinculados:** Muestra de juegos seleccionados por el gamer (ej: Valorant, LoL, Dota 2) y sus IDs de juego (Riot ID, Steam ID, Discord) en lugar de montos o dinero invertido.
- [x] **Perfil Público del Gamer (`/gamer/[id]`):** Vista accesible para otros usuarios que muestra únicamente:
  - Nombre, GamerTag y fecha de registro.
  - **Juegos de Interés** y rangos/prioridades.
  - **Cuentas de Juego Vinculadas (GamerTags)**: Riot ID, Steam ID, Discord.
  - **Reseñas Públicas Dejadas** a coaches (con calificación, fecha y comentario).
  - **Mentores Consultados** (sin mostrar precios, comprobantes ni transacciones privadas).
- [x] **Sistema Híbrido de Validación para Reseñas (B+C):**
  1. El **Coach marca la sesión como "Completada"** desde su panel.
  2. Si el coach no marca, el **sistema auto-confirma tras 24h** (Live Coaching) o **72h** (VOD Review) después de la fecha/hora programada.
  3. Se envía **notificación por correo al Gamer**: *"Tu sesión fue marcada como completada. ¿Deseas dejar una reseña o reportar un problema?"*
  4. El Gamer tiene dos opciones:
     - **✅ Confirmar & Reseñar:** Se desbloquea el formulario de reseña (1-5 estrellas + comentario con filtro anti-ofensivo).
     - **❌ Reportar Problema:** Se escala al Centro de Disputas del Administrador (Sección F).
  5. Si el gamer no responde en **7 días**, se confirma automáticamente sin reseña.

---

### E. Panel de Control del Coach (Mentor)
- [x] **Apartado de Notificaciones:** Centro de avisos donde se reciben notificaciones en tiempo real de nuevas reservas, abonos y mensajes.
- [x] **Gestión de Disponibilidad:** Calendario semanal para activar o bloquear turnos (mañana, tarde y noche) de atención libre.
- [x] **Gestión de Citas:** Lista de sesiones pendientes, en curso y finalizadas con datos del alumno (GamerTag, Rango objetivo, notas) y chat directo integrado.
- [x] **Billetera y Retiros:**
  - Balance acumulado disponible en Soles (S/. 1,480.00 PEN) y saldo retenido en escrow (S/. 320.00 PEN).
  - Modal para "Solicitar Retiro" a Yape, Plin o cuenta bancaria peruana (BCP, BBVA, Interbank) con historial de transferencias.
- [x] **Edición de Perfil:** Subida y actualización de prueba de rango (Tracker.gg / Riot ID) para re-verificación, modificación de tarifa por hora en Soles, biografía pedagógica, agentes/campeones enseñados y redes sociales (Twitch/Discord).

---

### F. Panel de Administración (Operado por ti)
- [x] **Verificación manual/automática de pruebas de rango de nuevos coaches:** Auditoría de DNI, teléfono Yape y comprobación de rango vía enlaces a Tracker.gg u OP.GG con botones para aprobar u otorgar el badge de verificado.
- [x] **Validación de pagos Yape/Plin:** Cola de comprobantes recibidos con número de operación, comprobación de voucher y liberación de cita contratada en el depósito en garantía (Escrow).
- [x] **Centro de resolución de disputas:** Arbitraje de reclamos por inasistencia o fallas de calidad entre Gamer y Coach con opciones de reembolso 100%, pago al coach o acuerdo 50/50.
- [x] **Métricas de ingresos por comisiones:** Panel de analíticas financieras con volumen total transaccionado (GMV en Soles PEN), ganancias netas por comisiones (15%) y desglose de ingresos por videojuego (*Valorant, LoL, Dota 2, CS2*).

---

## 3. Análisis de Competencia y Matriz de Diferenciación (Enfoque Perú)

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
