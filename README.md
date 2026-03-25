# Supply Chain Manager Pro

Sistema integral de gestión de cadena de suministros construido con Next.js, TypeScript y Tailwind CSS.

## Características

### Dashboard
- Métricas KPIs en tiempo real
- Gráficos de tendencias de pedidos
- Distribución de inventario por categoría
- Pedidos recientes y seguimiento de envíos

### Gestión de Inventario
- Catálogo completo de productos con SKUs
- Control de niveles de stock (mín/máx)
- Ubicaciones en almacén
- Estados: En Stock, Bajo Stock, Sin Stock
- Búsqueda y filtros avanzados

### Gestión de Pedidos
- Órdenes de compra completas
- Estados: Pendiente, Aprobado, Enviado, Entregado, Cancelado
- Prioridades: Baja, Media, Alta
- Detalle de productos por orden
- Acciones rápidas: Aprobar, Marcar enviado, Generar PDF

### Proveedores
- Directorio de proveedores con calificaciones
- Información de contacto completa
- Productos relacionados por proveedor
- Estados: Activo/Inactivo

### Logística
- Seguimiento de envíos en tiempo real
- Historial de eventos por envío
- Estados: Procesando, En Tránsito, Entregado, Retrasado
- Rutas origen-destino

### Informes y Análisis
- Tendencias de ingresos y órdenes
- Desempeño por categoría
- Productos más vendidos
- Distribución de ventas (gráfico circular)
- Exportación de datos

### Configuración
- Perfil de usuario
- Preferencias de notificaciones
- Seguridad (contraseña, 2FA)
- Apariencia (tema claro/oscuro)
- Gestión de datos (exportar/eliminar)

## Tecnologías

- **Framework**: Next.js 16 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Gráficos**: Recharts
- **Iconos**: Lucide React
- **Despliegue**: Vercel

## Requisitos Previos

- Node.js 18+
- npm o yarn

## Instalación

```bash
# Clonar o entrar al directorio
cd supply-chain-app

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar servidor de producción
npm start
```

## Despliegue en Vercel

### Opción 1: Desde GitHub (Recomendado)

1. Sube el proyecto a un repositorio GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa el repositorio
4. Vercel detectará automáticamente Next.js
5. Deploy automático

### Opción 2: CLI de Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Iniciar sesión
vercel login

# Desplegar
vercel

# Desplegar a producción
vercel --prod
```

### Opción 3: Importar carpeta

1. Ve a [vercel.com/new](https://vercel.com/new)
2. Selecciona "Import Project"
3. Arrastra la carpeta `supply-chain-app`
4. Deploy automático

## Estructura del Proyecto

```
supply-chain-app/
├── public/              # Archivos estáticos
├── src/
│   ├── app/            # Rutas (App Router)
│   │   ├── inventory/  # Página de inventario
│   │   ├── orders/     # Página de pedidos
│   │   ├── suppliers/  # Página de proveedores
│   │   ├── logistics/  # Página de logística
│   │   ├── reports/    # Página de informes
│   │   ├── settings/  # Página de configuración
│   │   ├── layout.tsx # Layout principal
│   │   ├── page.tsx   # Dashboard
│   │   └── globals.css # Estilos globales
│   ├── components/     # Componentes reutilizables
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── data/          # Datos de ejemplo
│   │   └── index.ts
│   └── types/         # Tipos TypeScript
│       └── index.ts
├── vercel.json        # Configuración de Vercel
├── tailwind.config.ts # Configuración de Tailwind
├── tsconfig.json      # Configuración de TypeScript
└── package.json
```

## Variables de Entorno

Para despliegue en Vercel, puedes configurar:

```env
# No requiere variables obligatorias para desarrollo
# Opcional:
NEXT_PUBLIC_APP_URL=https://tu-dominio.vercel.app
```

## Próximos Pasos

- [ ] Implementar autenticación con NextAuth.js
- [ ] Conectar base de datos (PostgreSQL/MongoDB)
- [ ] Agregar API routes para CRUD completo
- [ ] Implementar notificaciones en tiempo real
- [ ] Agregar exportación a PDF
- [ ] Implementar reportes avanzados
- [ ] Agregar gráficos adicionales
- [ ] Multi-idioma (i18n)
- [ ] PWA support

## Licencia

MIT

---

Construido con Next.js y desplegado en Vercel
