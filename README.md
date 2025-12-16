# TechZone - Sistema de Venta de Electrónica

Sitio web autogestionable de venta de electrónica con diseño moderno y original.

## Características

- 🎨 Diseño futurista con efectos neon y glassmorphism
- 🛍️ Catálogo de productos con categorías
- 🛒 Carrito de compras funcional
- 📦 Panel de administración completo
- 🎯 Gestión de productos, categorías y pedidos
- 📱 Diseño responsive

## Tecnologías

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma (SQLite)
- Zustand (Estado global)
- Framer Motion (Animaciones)

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Crea un archivo `.env` en la raíz del proyecto con:
```
DATABASE_URL="file:./dev.db"
```

3. Configura la base de datos:
```bash
npm run db:generate
npm run db:push
```

4. (Opcional) Pobla la base de datos con datos de ejemplo:
```bash
npm run db:seed
```

5. Inicia el servidor de desarrollo:
```bash
npm run dev
```

6. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Uso

### Panel de Administración

Accede a `/admin` para gestionar:
- **Productos**: Crear, editar y eliminar productos
- **Categorías**: Gestionar categorías de productos
- **Pedidos**: Ver y actualizar el estado de los pedidos

### Estructura de Productos

Los productos incluyen:
- Nombre y descripción
- Precio y stock
- Múltiples imágenes (JSON array)
- Especificaciones (JSON object)
- Categoría asociada
- Estado destacado y activo

## Scripts

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## Base de Datos

El proyecto usa SQLite con Prisma. Para ver la estructura de la base de datos, consulta `prisma/schema.prisma`.

## Personalización

Puedes personalizar los colores y estilos en:
- `tailwind.config.js` - Configuración de Tailwind
- `app/globals.css` - Estilos globales

