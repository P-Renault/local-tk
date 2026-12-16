# LocalTK Digital — interfaz multi-perfil

Prototipo frontend responsive para los cuatro perfiles de LocalTK Digital:
- Cliente
- Comercio
- Repartidor
- Administrador

## Requisitos
- Node.js 20 o superior
- npm

## Ejecutar localmente
```bash
npm install
npm run dev
```
Abrir la URL que indique Vite (normalmente http://localhost:5173).

## Compilar
```bash
npm run build
npm run preview
```

## Estructura
```text
LocalTK_Digital/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
└── src/
    ├── App.tsx
    ├── main.tsx
    └── styles.css
```

## Alcance y limitaciones
Este ZIP contiene una base frontend funcional de demostración, con navegación entre perfiles, vistas diferenciadas, datos de muestra y diseño responsive. No modifica ni reemplaza un repositorio existente y no incluye backend, autenticación real, persistencia, pagos, geolocalización real, mapas conectados ni despliegue. Las acciones que muestran mensajes son demostrativas.

Para conectar producción se debe integrar el proyecto real, definir el proveedor de autenticación y validar el esquema de datos/API. No se incluyen credenciales ni secretos.
