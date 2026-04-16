# Homora — Plan de Implementación

Aplicación móvil de organización del hogar con sistema de grupos, tareas, gamificación, chat, tienda y monetización por anuncios. Backend completo en Firebase, publicación en Play Store.

---

## Resumen Técnico

| Aspecto | Decisión |
|---|---|
| Framework | React Native CLI (no Expo) |
| Lenguaje | TypeScript |
| Backend | Firebase (Auth, Firestore, Storage, Cloud Messaging) |
| Notificaciones push | Firebase Cloud Messaging (FCM) + `@notifee/react-native` |
| Navegación | React Navigation v6 |
| Estado global | Zustand |
| Chat | Firestore (real-time listeners) |
| Anuncios | Google AdMob (react-native-google-mobile-ads) |
| i18n | `react-i18next` |
| Tema | Context API con tokens de diseño |
| Tienda in-app | `react-native-iap` |
| Audio | `react-native-audio-recorder-player` |
| Imagen/Video | `react-native-image-picker` + `react-native-video` |

---

## Estructura del Proyecto

```
homora/
├── src/
│   ├── assets/          # Imágenes, stickers, íconos, muebles del hogar
│   ├── components/      # Componentes reutilizables
│   ├── screens/         # Pantallas de la app
│   ├── navigation/      # Stack y Tab navigators
│   ├── hooks/           # Custom hooks
│   ├── store/           # Zustand stores
│   ├── services/        # Firebase, AdMob, notificaciones
│   ├── i18n/            # Traducciones ES/EN
│   ├── theme/           # Tokens de color, tipografía, dark/light
│   └── utils/           # Helpers, constantes
├── android/             # Generado por RN CLI
├── ios/                 # (Omitido en primera fase)
├── firebase.json
└── google-services.json
```

---

## Módulos y Pantallas

### 1. Autenticación
- `SplashScreen` — Animación de entrada con logo Homora
- `OnboardingScreen` — Carrusel de bienvenida (3 slides)
- `LoginScreen` — Email + password / Google Sign-In
- `RegisterScreen` — Registro con avatar, nombre, fecha de nacimiento
- `ForgotPasswordScreen`

### 2. Perfil
- `ProfileScreen` — Avatar (customizable con tienda), nombre, reputación/semáforo, puntos, historial de tareas y logros
- `EditProfileScreen`
- Avatar virtual: imagen base + capas de objetos desbloqueables (ropa, accesorios)

### 3. Grupos (Hogar)
- `GroupsListScreen` — Lista de grupos del usuario
- `CreateGroupScreen` — Nombre, descripción, tipo, imagen, invitar miembros
- `GroupDetailScreen` — Vista principal del grupo: tareas, miembros, chat, hogar
- `GroupSettingsScreen` (solo admin) — Gestionar miembros, sanciones, permisos

### 4. Hogar Dinámico
- Canvas 2D interactivo con imagen de fondo (habitación) y muebles/objetos como capas SVG/PNG
- Objetos desbloqueables con puntos o compra
- Cada grupo tiene su propio hogar visual

### 5. Tareas
- `TasksScreen` — Lista de tareas del usuario en el grupo (pendientes, completadas)
- `CreateTaskScreen` (admin) — Nombre, descripción, asignados, frecuencia (diaria/semanal/mensual), horario con notificación push, sanción por incumplimiento
- Marcar tarea como completa → Anuncio intersticial de AdMob → Suma de puntos
- Sistema de racha (streak) por días consecutivos cumplidos

### 6. Sanciones y Reputación
- Semáforo de reputación: Verde (bueno), Amarillo (alerta), Rojo (sanción activa)
- Puntos: +X al completar, -X al vencer sin completar
- "Familiar de la semana": el de mayor puntaje en el período
- Sanciones personalizadas creadas por el admin: condición + consecuencia (texto libre) + multa en puntos

### 7. Chat Grupal
- Real-time con Firestore
- Mensajes: texto, emojis, stickers internos, audio (grabar in-app), foto, video
- Editar y eliminar mensajes propios
- Reacciones (long press)
- Indicador de "escribiendo..."

### 8. Tienda
- `StoreScreen` — Categorías: Avatares, Stickers, Muebles del hogar, Paquetes de puntos
- Moneda virtual "HoCoins"
- Compra con: HoCoins gratis (ganados por tareas), ver anuncio de recompensa (rewarded ad), o compra real (IAP)
- Elementos desbloqueados se sincronizan en Firestore del perfil

### 9. Notificaciones
- Push con FCM + Notifee (canales Android)
- Recordatorios de tareas con horario programado
- Alertas de reputación baja
- Notificación de nuevo mensaje en chat
- "Familiar de la semana" cada lunes

### 10. Configuración
- `SettingsScreen`
  - Datos de cuenta (nombre, email, avatar)
  - Notificaciones (activar/desactivar por tipo)
  - Idioma: Español / Inglés
  - Tema: Claro / Oscuro
  - Cerrar sesión / Eliminar cuenta

---

## Firebase — Estructura Firestore

```
users/{uid}
  - displayName, photoURL, email, points, reputation, avatarItems[], unlockedStickers[], unlockedFurniture[]

groups/{groupId}
  - name, description, type, adminUid, members[{uid, role}], homeState{}, createdAt

groups/{groupId}/tasks/{taskId}
  - title, description, assignedTo[], frequency, schedule?, penaltyPoints, penalty{condition, consequence}

groups/{groupId}/messages/{messageId}
  - senderId, type(text|audio|sticker|image|video), content, createdAt, editedAt?, deleted?

groups/{groupId}/completions/{date}_{uid}_{taskId}
  - completed, completedAt, streak

store/
  - items/{itemId}: type, name, price(HoCoins), priceReal?, assetUrl
```

---

## Monetización

| Fuente | Implementación |
|---|---|
| **Intersticial** | Después de cada tarea marcada como completada |
| **Rewarded Ad** | Para desbloquear avatar/stickers/muebles sin pagar |
| **IAP** | Paquetes de HoCoins ($0.99, $2.99, $4.99) |
| **IAP** | Paquetes de elementos premium (muebles exclusivos, stickers limitados) |

---

## Diseño Visual

- **Paleta Principal**: Violeta oscuro + coral cálido (tema vibrante y amigable)
- **Dark Mode**: Grises profundos con acentos violetas/corales
- **Tipografía**: `Nunito` (redondeada, familiar, legible)
- **Icónos**: `react-native-vector-icons` (MaterialCommunity + FontAwesome5)
- **Animaciones**: `react-native-reanimated` v3 + `Lottie`
- **UI Kit**: Componentes propios, sin dependencia de UI libraries pesadas

---

## Fases de Desarrollo

### Fase 1 — Fundaciones (scaffold + auth + navegación + tema)
- [ ] Init proyecto React Native CLI con TypeScript
- [ ] Configurar Firebase (Auth, Firestore, Storage, FCM)
- [ ] Sistema de tema Dark/Light + i18n ES/EN
- [ ] Navegación base (Stack + Bottom Tabs)
- [ ] Pantallas de Auth (Login, Register, Splash, Onboarding)

### Fase 2 — Perfiles y Grupos
- [ ] Pantalla de perfil con avatar básico
- [ ] Crear/unirse a grupos
- [ ] Vista principal del grupo

### Fase 3 — Tareas y Gamificación
- [ ] CRUD de tareas (admin)
- [ ] Asignación y completado con puntos
- [ ] Sistema de reputación/semáforo
- [ ] Sanciones personalizadas
- [ ] Notificaciones push con FCM

### Fase 4 — Chat
- [ ] Chat en tiempo real
- [ ] Mensajes de audio, foto, video
- [ ] Stickers internos
- [ ] Editar/eliminar

### Fase 5 — Hogar Dinámico y Tienda
- [ ] Canvas interactivo del hogar
- [ ] Sistema de tienda con HoCoins
- [ ] Rewarded Ads + IAP

### Fase 6 — AdMob + Pulido final
- [ ] Intersticiales post-tarea
- [ ] Configuración completa
- [ ] Preparación para Play Store (keystore, signing)

---

## Preguntas Abiertas

> [!IMPORTANT]
> **1. ¿Tienes ya cuenta de Firebase creada?** Si no, la crearemos juntos con el nombre de proyecto `homora-app` o el que prefieras.

> [!IMPORTANT]
> **2. ¿Tienes cuenta de AdMob de Google?** Se necesita para los anuncios intersticiales y rewarded. Si la tienes, ¿tienes ya los App IDs?

> [!IMPORTANT]
> **3. ¿Tienes cuenta de Google Play Developer?** (Pago único de $25 USD) — necesaria antes de publicar.

> [!WARNING]
> **4. El proyecto se inicializará en:** `C:\Users\julia\OneDrive\Documentos\VUE RUUM PROJECTS\HOMORA\` — ¿Confirmas esta ruta? Si la carpeta ya existe con contenido, ¿la reemplazamos o buscamos otra ruta?

> [!NOTE]
> **5. iOS:** ¿Ignoramos iOS por ahora y apuntamos solo a Android/Play Store? (Recomiendo sí, para ir más rápido.)

> [!NOTE]
> **6. HoCoins:** ¿Los usuarios pueden regalar HoCoins entre sí dentro de un grupo? ¿O solo se usan en la tienda propia?

> [!NOTE]
> **7. Sanciones monetarias reales:** Las sanciones de "$2.000 pesos a cada integrante" serían registradas manualmente por el admin en la app (sin procesamiento de pagos real), ¿correcto? Integrar pasarelas de pago como PSE o Bancolombia añade mucha complejidad y regulación.

---

## Plan de verificación

1. Correr `npx react-native doctor` para confirmar entorno Android OK
2. Build debug en dispositivo/emulador Android
3. Verificar auth flow completo (registro → login → perfil)
4. Verificar notificaciones push en dispositivo físico
5. Verificar AdMob en modo test antes de producción
