# Poke Dashboard - Prueba Técnica OMC

Aplicación web para gestionar un equipo Pokémon con análisis estratégico.

## 🚀 Características

- **Gestión de Equipo Pokémon**: Agrega hasta 6 pokémon a tu equipo desde la Pokédex
- **Análisis de Equipo**: Análisis estratégico con recomendaciones basadas en estadísticas
- **Sistema de Temas**: Modo claro/oscuro
- **Diseño Responsivo**: Funciona en dispositivos móviles y escritorio
- **Pokédex**: Explora los primeros 1000 Pokémon de la primera generación
- **Filtros**: Busca Pokémon por nombre y tipo

## 🛠️ Tecnologías

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 + Tailwind CSS 4
- **Estado**: Zustand
- **Datos**: PokéAPI
- **Iconos**: Lucide React

## 📋 Requisitos

- Node.js 18+
- npm o yarn

## 🏃‍♂️ Ejecutar el proyecto

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

## 📁 Estructura del Proyecto

```
src/
├── app/                    # Páginas de Next.js
│   ├── page.tsx           # Dashboard principal
│   ├── pokemon/           # Página Pokédex
│   ├── leads/             # Página de Leads (CRM)
│   └── layout.tsx         # Layout principal
├── features/               # Funcionalidades por módulo
│   ├── pokemon/           # Módulo Pokémon
│   │   ├── components/    # Componentes UI
│   │   ├── hooks/         # Custom hooks
│   │   ├── services/      # Servicios API
│   │   └── types/         # Tipos TypeScript
│   ├── dashboard/         # Componentes del dashboard
│   ├── leads/            # Módulo de Leads
│   └── ai-summary/        # Análisis de IA
└── shared/                # Componentes compartidos
    └── components/         # Button, Input, Modal, etc.
```

## 🎨 Personalización

### Temas

El sistema de temas se maneja con Zustand en `src/features/pokemon/hooks/useThemeStore.ts`

### Colores

El color principal de la aplicación es rojo (`red-500`), definido en los componentes Button y StatCard.

## 📝 Licencia

MIT
