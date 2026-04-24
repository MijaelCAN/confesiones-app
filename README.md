# 💌 Aplicación de Confesión Amorosa

Una aplicación web moderna y romántica construida con React + TypeScript + Firebase Firestore para hacer una confesión/pregunta amorosa de forma elegante y gestionar las respuestas.

## 🎯 Características

✅ **Mensaje oculto** - La confesión se revela solo al hacer clic en un botón
✅ **Dos opciones de respuesta** - "Algo más" o "Solo amigos"
✅ **Prevención de doble voto** - localStorage + Firestore para evitar respuestas duplicadas
✅ **Contador de tiempo** - Muestra cuánto tiempo ha pasado desde el envío
✅ **Pantalla de agradecimiento personalizada** - Mensajes diferentes según la respuesta
✅ **Panel administrativo secreto** - Ver todas las respuestas con timestamps
✅ **Diseño responsivo** - Perfecto en móvil, tablet y desktop
✅ **Interfaz romántica** - Gradientes hermosos y animaciones suaves

## 📋 Requisitos Previos

- Node.js 14+ instalado
- npm o yarn
- Una cuenta de Firebase (gratuita)

## 🚀 Instalación Rápida

### 1️⃣ Crear Proyecto Firebase

1. Ve a https://console.firebase.google.com
2. Haz clic en "Crear proyecto"
3. Nombre: `confession-app` (o el que prefieras)
4. Desactiva Google Analytics (opcional) y crea el proyecto
5. En la izquierda, ve a "Compiladores" → "Firestore Database"
6. Haz clic en "Crear base de datos"
7. Elige la ubicación más cercana (Sudamérica: `sa-east1`)
8. Modo de inicio: **"Comenzar en modo de prueba"** (por ahora)
9. Espera a que se cree la base de datos

### 2️⃣ Obtener Credenciales de Firebase

1. En Firebase Console, haz clic en el ícono de engranaje (⚙️) → "Configuración del proyecto"
2. Ve a la sección "Tus aplicaciones" y haz clic en "Agregar app"
3. Elige "Web" (</> ícono)
4. Dale un nombre: `confession-app`
5. Copia el objeto de configuración que aparece (verás `const firebaseConfig = { ... }`)
6. **NO registres** la app en Hosting por ahora

### 3️⃣ Configurar Variables de Entorno

En la raíz del proyecto, abre `.env.local` y reemplaza los valores:

```
REACT_APP_FIREBASE_API_KEY=AIzaSy...
REACT_APP_FIREBASE_AUTH_DOMAIN=confession-app-xxxxx.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=confession-app-xxxxx
REACT_APP_FIREBASE_STORAGE_BUCKET=confession-app-xxxxx.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=12345678901
REACT_APP_FIREBASE_APP_ID=1:12345678901:web:abc123def456
```

### 4️⃣ Instalar Dependencias

```bash
npm install
```

### 5️⃣ Configurar Reglas de Firestore

En Firebase Console:
1. Ve a "Firestore Database"
2. Haz clic en la pestaña "Reglas"
3. Reemplaza el contenido con:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /responses/{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 31);
    }
  }
}
```

4. Haz clic en "Publicar"

⚠️ **Nota de seguridad**: Estas reglas son permisivas. Para producción, implementa autenticación más restrictiva.

## 📱 Uso de la Aplicación

### Ejecutar en Desarrollo

```bash
npm start
```

Se abrirá automáticamente en http://localhost:3000

### Flujo de Usuario

1. **Carga**: Genera ID único para cada visitante
2. **Interfaz principal**: Botón "💌 Quiero ser sincero"
3. **Revelar mensaje**: Aparece la confesión
4. **Responder**: Dos opciones de respuesta
5. **Confirmación**: Pantalla de agradecimiento personalizada
6. **Prevención de doble voto**: No puede responder nuevamente

### Panel Administrativo Secreto

Accede a: http://localhost:3000/admin/ver-respuesta

Contraseña por defecto: `misecreto2026`

Para cambiar: edita `src/utils/environment.ts`

```typescript
export const ADMIN_PASSWORD = "tu-nueva-contraseña";
```

## 🛠️ Estructura del Proyecto

```
confession-app/
├── src/
│   ├── components/
│   │   ├── ConfessionMessage.tsx
│   │   ├── ResponseButtons.tsx
│   │   ├── ThankYouScreen.tsx
│   │   └── AdminPanel.tsx
│   ├── services/
│   │   └── firebaseService.ts
│   ├── utils/
│   │   ├── environment.ts
│   │   └── timeUtils.ts
│   ├── App.tsx
│   ├── App.css
│   └── index.tsx
├── public/
├── .env.local
├── package.json
└── tsconfig.json
```

## 🎨 Personalización

### Cambiar el Mensaje de Confesión

Abre `src/components/ConfessionMessage.tsx` y edita `confessionText`

### Cambiar Colores

Los gradientes están en `src/App.css`. Busca:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Cambiar Respuestas

Edita `src/components/ThankYouScreen.tsx` en la función `getMessage()`

## 🚀 Compartir el Enlace

Para que sea accesible desde otros dispositivos:

**Opción 1: ngrok**
```bash
npm install -g ngrok
npm start
# En otra terminal
ngrok http 3000
```

**Opción 2: localtunnel**
```bash
npm install -g localtunnel
npm start
# En otra terminal
lt --port 3000
```

**Opción 3: Compartir pantalla en videollamada**

Simplemente comparte tu pantalla y que acceda a http://localhost:3000

## 🔐 Cambiar Contraseña de Admin

Edita `src/utils/environment.ts`:

```typescript
export const ADMIN_PASSWORD = "nueva_contraseña_secreta";
```

## 📦 Construir para Producción

```bash
npm run build
```

Crea carpeta `build/` lista para desplegar.

## 🐛 Solución de Problemas

**Firebase no conecta**
- Verifica que `.env.local` tenga valores correctos
- Abre DevTools (F12) → Console para errores
- Asegúrate que Firestore Database está creada

**Las respuestas no se guardan**
- Revisa que la colección `responses` exista en Firestore
- Verifica que las reglas de Firestore sean permisivas

**Panel admin no abre**
- Accede a http://localhost:3000/admin/ver-respuesta
- Usa contraseña correcta (default: `misecreto2026`)

## 📊 Estructura Firestore

Colección `responses`:

```json
{
  "confessionId": "main_confession",
  "answer": "mas" o "amigos",
  "timestamp": 1682191829500,
  "respondentId": "respondent_1682191829500_abc123"
}
```

## 💝 Buena suerte

Esperamos que la aplicación te ayude a expresar tus sentimientos. ¡La sinceridad siempre es lo mejor!

Construido con ❤️ usando React, TypeScript y Firebase
