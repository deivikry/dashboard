# Arquitectura del Proyecto

## Visión General

El dashboard sigue una arquitectura **monolítica con Next.js** que combina frontend y backend (API Routes) en un único proyecto desplegado en Vercel. Snowflake actúa como la base de datos analítica.

```
┌─────────────────────────────────────────────────────────────────┐
│                         Vercel                                  │
│  ┌──────────────┐  ┌──────────────────┐  ┌─────────────────┐    │
│  │   Frontend   │  │   API Routes     │  │   Env Vars     │    │
│  │   (React)    │  │   (Next.js)      │  │   (Secrets)    │    │
│  └──────┬───────┘  └────────┬─────────┘  └─────────────────┘    │
│         │                   │                                   │
│         └───────────────────┼───────────────────────────────────┤
│                             │                                   │
│         ┌───────────────────┴─────────────────────────────────┐│
│         │                   │                                   ││
│  ┌──────▼───────┐  ┌────────▼─────────┐                        ││
│  │   snowflake  │  │   Snowflake       │                        ││
│  │   -sdk       │──│   Database        │                        ││
│  │              │  │   (STUDENT_DASH)  │                        ││
│  └──────────────┘  └──────────────────┘                         ││
└─────────────────────────────────────────────────────────────────┘
```

## Estructura de Carpetas

### `/src/pages/api/` - Backend (API Routes)

Cada endpoint es un archivo independiente que:
1. Valida el método HTTP
2. Ejecuta queries a Snowflake usando `lib/snowflake.ts`
3. Transforma los resultados
4. Retorna JSON responses

```
/api
├── health.ts              # GET - Health check
├── kpis.ts                # GET - KPIs summary
├── charts/
│   ├── gpa-by-major.ts
│   ├── burnout-distribution.ts
│   └── genai-hours-distribution.ts
└── students/
    └── index.ts           # GET - Paginated student list
```

### `/src/components/` - Frontend (React)

Componentes modulares y reutilizables:

| Componente | Responsabilidad |
|------------|-----------------|
| `DashboardLayout` | Layout principal con sidebar y header |
| `KPICards` | Tarjetas de indicadores clave (6 KPIs) |
| `Charts` | Gráficos con Chart.js (Bar, Doughnut, Line) |
| `DataTable` | Tabla interactiva con react-table |
| `common` | Elementos reutilizables (Loading, Error, Empty) |

### `/src/lib/` - Utilidades

| Archivo | Descripción |
|---------|-------------|
| `snowflake.ts` | Cliente de conexión a Snowflake con pooling básico |
| Tipos | TypeScript interfaces para tipado fuerte |

## Flujo de Datos

```
1. Usuario accede a /dashboard
   ↓
2. Next.js renderiza la página (Server Component)
   ↓
3. useEffect hace fetch a /api/kpis, /api/charts/*
   ↓
4. API Route ejecuta query en Snowflake
   ↓
5. Snowflake retorna resultados
   ↓
6. API Route formatea y retorna JSON
   ↓
7. React actualiza estado con useState
   ↓
8. Componentes re-renderizan con datos
```

## Modelo de Datos (Snowflake)

### Tabla Principal: STUDENT_AI_IMPACT

```sql
STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT
├── STUDENT_ID (PK)        NUMBER
├── MAJOR_CATEGORY         VARCHAR
├── YEAR_OF_STUDY          VARCHAR
├── PRE_SEMESTER_GPA       FLOAT
├── WEEKLY_GENAI_HOURS     FLOAT
├── PRIMARY_USE_CASE       VARCHAR
├── PROMPT_ENGINEERING_SKILL VARCHAR
├── TOOL_DIVERSITY         NUMBER
├── PAID_SUBSCRIPTION      BOOLEAN
├── TRADITIONAL_STUDY_HOURS FLOAT
├── PERCEIVED_AI_DEPENDENCY NUMBER
├── INSTITUTIONAL_POLICY   VARCHAR
├── ANXIETY_LEVEL...       NUMBER
├── POST_SEMESTER_GPA      FLOAT
├── SKILL_RETENTION_SCORE  FLOAT
└── BURNOUT_RISK_LEVEL     VARCHAR
```

### Vistas de Análisis

- `VW_KPI_SUMMARY` - Métricas agregadas para KPIs
- `VW_GPA_BY_MAJOR` - GPA por carrera
- `VW_BURNOUT_DISTRIBUTION` - Distribución de burnout

## Consideraciones de Rendimiento

1. **Agregaciones en Snowflake**: Los cálculos complejos se hacen en la base de datos, no en frontend
2. **Paginación server-side**: La tabla de estudiantes usa paginación para manejar 50k+ registros
3. **Debounce en búsqueda**: La búsqueda tiene 300ms de delay para evitar запросы excesivos
4. **Promises.all**: Las llamadas a múltiples APIs se ejecutan en paralelo

## Seguridad

1. **Credenciales en variables de entorno**: Nunca expuestas en código
2. **Vercel Secrets**: Usar para producción
3. **Sin SQL injection directa**: Los queries usan parámetros cuando es posible
4. **Rate limiting**: Considerar para producción (no implementado en versión actual)

## Despliegue

### Vercel (Recomendado)

1. Push a GitHub/GitLab
2. Conectar repo a Vercel
3. Configurar env vars en dashboard de Vercel
4. Deploy automático

### Local

```bash
npm run dev
# http://localhost:3000
```