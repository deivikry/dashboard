# AI Student Impact Dashboard

Dashboard administrativo para la clase de **Bases de Datos Masivas** que analiza el impacto del uso de IA generativa en el rendimiento estudiantil.

## Stack Tecnológico

| Componente | Tecnología | Versión |
|------------|-----------|---------|
| Framework | Next.js | 14.2.15 |
| Lenguaje | TypeScript | 5.6.3 |
| UI Base | Tailwind CSS | 3.4.14 |
| Gráficos | Chart.js + react-chartjs-2 | 4.4.4 / 5.2.0 |
| Tabla | @tanstack/react-table | 8.20.5 |
| Driver DB | snowflake-sdk | 1.14.0 |
| Despliegue | Vercel | - |

## Estructura del Proyecto

```
/dashboard
├── /src
│   ├── /app              # Next.js App Router pages
│   ├── /components       # Componentes React
│   │   ├── /DashboardLayout
│   │   ├── /KPICards
│   │   ├── /Charts
│   │   ├── /DataTable
│   │   └── /common
│   ├── /lib              # Utilidades y conexión Snowflake
│   ├── /types            # TypeScript types
│   └── /styles           # Estilos globales
├── /snowflake-scripts    # Scripts SQL
├── /docs                 # Documentación
├── .env.example          # Template de variables de entorno
├── package.json
└── next.config.js
```

## Instalación

1. **Clonar el repositorio**
```bash
git clone <repo-url>
cd dashboard
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
# Editar .env.local con tus credenciales de Snowflake
```

4. **Ejecutar localmente**
```bash
npm run dev
```

## Configuración de Snowflake

1. Crear una cuenta de prueba en [Snowflake](https://www.snowflake.com/)
2. Ejecutar los scripts en `/snowflake-scripts/`:
   - `01_create_table.sql` - Crear tabla y stage
   - `02_copy_into.sql` - Cargar datos (subir CSV primero)
   - `03_views.sql` - Crear vistas para análisis

3. Verificar que el CSV esté en el stage antes de ejecutar COPY INTO

## Variables de Entorno Requeridas

```env
SNOWFLAKE_ACCOUNT=tu_cuenta
SNOWFLAKE_USERNAME=tu_usuario
SNOWFLAKE_PASSWORD=tu_password
SNOWFLAKE_ROLE=ACCOUNTADMIN
SNOWFLAKE_WAREHOUSE=COMPUTE_WH
SNOWFLAKE_DATABASE=STUDENT_DASHBOARD
SNOWFLAKE_SCHEMA=RAW
```

## Despliegue en Vercel

1. Conectar el repositorio a Vercel
2. Configurar las variables de entorno en el panel de Vercel
3. Deploy automático al hacer push a main

## API Endpoints

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/health` | GET | Verificar conexión a Snowflake |
| `/api/kpis` | GET | KPIs principales del dashboard |
| `/api/charts/gpa-by-major` | GET | GPA promedio por carrera |
| `/api/charts/burnout-distribution` | GET | Distribución de burnout |
| `/api/charts/genai-hours-distribution` | GET | Distribución de horas GenAI |
| `/api/students` | GET | Lista de estudiantes (paginada) |

### Parámetros de `/api/students`

| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `page` | number | 1 | Número de página |
| `pageSize` | number | 25 | Registros por página |
| `search` | string | "" | Búsqueda por ID, carrera o uso |
| `major` | string | "" | Filtrar por carrera |
| `year` | string | "" | Filtrar por año de estudio |

## Scripts Disponibles

```bash
npm run dev      # Desarrollo local
npm run build    # Build de producción
npm run start    # Iniciar servidor de producción
npm run lint     # Verificar código con ESLint
npm run typecheck # Verificar tipos TypeScript
```

## Dataset

El dataset `ai_student_impact_dataset.csv` contiene 50,000 registros de estudiantes con:

- Datos demográficos (ID, carrera, año de estudio)
- Métricas de GPA (pre y post semestre)
- Uso de IA generativa (horas, caso de uso, skill)
- Indicadores de bienestar (burnout, ansiedad, retención)

## Autor

Proyecto académico para **Bases de Datos Masivas**