# Homora — Plan de Implementación (Flutter)

Aplicación móvil exclusiva para Android enfocada en la organización del hogar, con sistema de grupos, tareas, gamificación, chat, tienda y monetización (anuncios e IAP).

---

## Resumen Técnico

| Aspecto | Decisión |
|---|---|
| Framework | Flutter |
| Plataforma | Android (exclusivo) |
| Estado Global | Riverpod |
| Navegación | go_router |
| Backend | Firebase (Auth, Firestore, Storage, Cloud Messaging) |
| Base de Datos | Cloud Firestore |
| Monetización | google_mobile_ads (AdMob), in_app_purchase (IAP) |

---

## Estructura del Proyecto y Lógica de Negocio

### 1. Sistema de Tareas vs Reglas
- **Tareas**: Son obligaciones con un plazo. Si se cumplen a tiempo, generan Monedas. Si se cumplen tarde pero dentro del plazo límite, se puede usar un *Rewarded Ad* para pasarla a verde. Si vence el plazo final, se aplica una sanción automática.
- **Reglas**: Acuerdos de convivencia debatidos en el chat e impuestos por el Admin. Romper una regla genera una sanción preestablecida.
- **Auto-asignación**: El Admin del grupo tiene la capacidad de asignarse tareas a sí mismo.

### 2. Economía y Monetización
- **Monedas**: Única moneda virtual de la aplicación (reemplaza a los "HoCoins").
- **Anuncios Intersticiales**: 
  - Se muestran al guardar cambios de personalización del hogar o del avatar.
  - Aparecen periódicamente según tiempo de uso realista, de forma no invasiva (nunca mientras se escribe un mensaje o se completa una tarea).
- **Anuncios Recompensados (Rewarded Ads)**:
  - Para obtener Monedas adicionales.
  - Para "salvar" una tarea entregada tarde (en amarillo/rojo) y registrarla como puntual (verde), siempre que no haya superado la fecha/hora de sanción definitiva.
- **Microtransacciones (IAP - Dinero Real)**:
  - Compra de objetos premium para el hogar, avatares premium y stickers premium.
  - Opción de pago único/suscripción para **bloquear anuncios intersticiales**.

### 3. Hogar Dinámico y Personalización
- Canvas 2D en el que se ubican objetos comprados en la tienda.
- Personalización de avatares mediante compra de partes (ropa, accesorios).
- Todo se compra con Monedas (o con dinero real si son premium).

### 4. Chat Grupal
- Permite debate de Reglas y convivencia general.
- Uso de stickers adquiridos en la tienda.
- Soportado por Firebase Firestore (tiempo real).

---

## Siguientes Pasos (Ejecución)
1. Integrar y configurar Firebase (añadir dependencias `firebase_core`, `firebase_auth`, etc.).
2. Configurar la estructura de carpetas en `lib/` (features, core, shared).
3. Establecer el enrutamiento con `go_router` y el provider con `flutter_riverpod`.
4. Empezar a desarrollar el flujo de autenticación y Onboarding.
