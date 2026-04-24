# 🚀 INICIO RÁPIDO (5 minutos)

## Paso 1: Obtener Credenciales de Firebase

1. Abre https://console.firebase.google.com
2. Crea un nuevo proyecto (o usa uno existente)
3. Haz clic en "Compiladores" → "Firestore Database" → "Crear base de datos"
4. Elige ubicación cercana y "Modo de prueba"
5. Haz clic en ⚙️ (Configuración) → "Tus aplicaciones" → Agrega app Web
6. Copia tu configuración Firebase (verás un objeto con apiKey, projectId, etc)

## Paso 2: Configurar las Credenciales

Abre `.env.local` en la raíz del proyecto y reemplaza:

```
REACT_APP_FIREBASE_API_KEY=AIzaSy... (copia aquí tu apiKey)
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com (copia aquí)
REACT_APP_FIREBASE_PROJECT_ID=your-project-id (copia aquí)
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com (copia aquí)
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789 (copia aquí)
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abc123 (copia aquí)
```

## Paso 3: Ejecutar la App

```bash
npm start
```

Se abrirá automáticamente en http://localhost:3000

## Paso 4: Configurar Firestore Rules (IMPORTANTE)

En Firebase Console:
1. Ve a "Firestore Database"
2. Abre la pestaña "Reglas"
3. Reemplaza TODO con esto:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /responses/{document=**} {
      allow read, write;
    }
  }
}
```

4. Publica los cambios

## Listo! 🎉

La app está funcionando. Ahora:

- **Accede con tu celular**: Usa ngrok
```bash
npm install -g ngrok
ngrok http 3000
```
Copia el link https://... y comparte

- **Panel de admin**: http://localhost:3000/admin/ver-respuesta
  Contraseña: `misecreto2026`

- **Cambiar el mensaje**: Edita `src/components/ConfessionMessage.tsx`

- **Cambiar contraseña admin**: Edita `src/utils/environment.ts`

¡Buena suerte! 💌
