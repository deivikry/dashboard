# API Documentation

## Base URL

```
https://tu-dominio.vercel.app/api
```

En desarrollo local:
```
http://localhost:3000/api
```

## Endpoints

---

### GET /health

Verifica la conexión a Snowflake.

**Response 200:**
```json
{
  "status": "ok",
  "message": "Connected to Snowflake successfully"
}
```

**Response 500:**
```json
{
  "status": "error",
  "message": "Connection failed",
  "error": "Failed to connect to Snowflake"
}
```

---

### GET /kpis

Retorna los KPIs principales del dashboard.

**Response 200:**
```json
{
  "totalStudents": 50000,
  "avgGPADelta": 0.023,
  "avgGenAIHours": 10.45,
  "burnoutHighPercent": 33.4,
  "avgSkillRetention": 72.1,
  "topUseCase": "Debugging/Troubleshooting"
}
```

**Response 500:**
```json
{
  "error": "Failed to fetch KPIs",
  "message": "Error details"
}
```

---

### GET /charts/gpa-by-major

Retorna el GPA promedio por categoría de carrera.

**Response 200:**
```json
[
  {
    "MAJOR_CATEGORY": "Arts",
    "AVG_PRE_GPA": 3.2,
    "AVG_POST_GPA": 3.25,
    "AVG_GPA_DELTA": 0.05,
    "STUDENT_COUNT": 5000
  },
  {
    "MAJOR_CATEGORY": "Business",
    "AVG_PRE_GPA": 3.3,
    "AVG_POST_GPA": 3.32,
    "AVG_GPA_DELTA": 0.02,
    "STUDENT_COUNT": 10000
  }
]
```

---

### GET /charts/burnout-distribution

Retorna la distribución de niveles de burnout.

**Response 200:**
```json
[
  {
    "BURNOUT_RISK_LEVEL": "Low",
    "COUNT": 16667,
    "PERCENTAGE": 33.3
  },
  {
    "BURNOUT_RISK_LEVEL": "Medium",
    "COUNT": 16667,
    "PERCENTAGE": 33.3
  },
  {
    "BURNOUT_RISK_LEVEL": "High",
    "COUNT": 16666,
    "PERCENTAGE": 33.3
  }
]
```

---

### GET /charts/genai-hours-distribution

Retorna la distribución de horas semanales de GenAI.

**Response 200:**
```json
[
  {
    "BUCKET": "0-5 hrs",
    "COUNT": 10000
  },
  {
    "BUCKET": "5-10 hrs",
    "COUNT": 15000
  },
  {
    "BUCKET": "10-15 hrs",
    "COUNT": 10000
  },
  {
    "BUCKET": "15-20 hrs",
    "COUNT": 7500
  },
  {
    "BUCKET": "20+ hrs",
    "COUNT": 7500
  }
]
```

---

### GET /students

Retorna una lista paginada de estudiantes.

**Query Parameters:**

| Parámetro | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `page` | number | 1 | Número de página |
| `pageSize` | number | 25 | Registros por página (máx. 100) |
| `search` | string | "" | Búsqueda por ID, carrera o uso |
| `major` | string | "" | Filtrar por categoría de carrera |
| `year` | string | "" | Filtrar por año de estudio |

**Response 200:**
```json
{
  "data": [
    {
      "STUDENT_ID": 100001,
      "MAJOR_CATEGORY": "Humanities",
      "YEAR_OF_STUDY": "Senior",
      "PRE_SEMESTER_GPA": 2.418,
      "WEEKLY_GENAI_HOURS": 23.31,
      "PRIMARY_USE_CASE": "Copywriting/Drafting",
      "PROMPT_ENGINEERING_SKILL": "Beginner",
      "TOOL_DIVERSITY": 1,
      "PAID_SUBSCRIPTION": true,
      "TRADITIONAL_STUDY_HOURS": 8.13,
      "PERCEIVED_AI_DEPENDENCY": 5,
      "INSTITUTIONAL_POLICY": "Allowed_With_Citation",
      "ANXIETY_LEVEL_DURING_EXAMS": 6,
      "POST_SEMESTER_GPA": 2.393,
      "SKILL_RETENTION_SCORE": 86.44,
      "BURNOUT_RISK_LEVEL": "High"
    }
  ],
  "total": 50000,
  "page": 1,
  "pageSize": 25
}
```

## Ejemplos de Uso

### JavaScript (Fetch API)

```javascript
// Fetch KPIs
const kpis = await fetch('/api/kpis').then(r => r.json());

// Fetch students con filtros
const params = new URLSearchParams({
  page: '1',
  pageSize: '25',
  search: 'Business',
  major: 'Business'
});
const students = await fetch(`/api/students?${params}`).then(r => r.json());
```

### cURL

```bash
# Health check
curl https://tu-dominio.vercel.app/api/health

# KPIs
curl https://tu-dominio.vercel.app/api/kpis

# Estudiantes paginados
curl "https://tu-dominio.vercel.app/api/students?page=1&pageSize=10"
```

## Códigos de Error

| Código | Descripción |
|--------|-------------|
| 200 | Success |
| 405 | Method not allowed |
| 404 | No data found |
| 500 | Internal server error |