# NestJS Bull Queue Chuck Norris App

Una aplicación NestJS que utiliza Bull Queue con Redis para procesar trabajos que obtienen chistes de Chuck Norris de manera asíncrona.

## 🚀 Características

- **NestJS**: Framework robusto para Node.js
- **Bull Queue**: Sistema de colas con Redis para procesamiento asíncrono
- **API Chuck Norris**: Consume chistes aleatorios de https://api.chucknorris.io
- **Retraso de 10 segundos**: Los workers se ejecutan después de 10 segundos
- **Logs detallados**: Muestra información completa por consola
- **📚 Swagger UI**: Documentación interactiva completa de la API
- **✅ Validación**: Validación automática de DTOs con class-validator
- **🔍 Monitoreo**: Endpoint para consultar estado de la cola de workers

## 📋 Prerrequisitos

- Node.js (versión 16 o superior)
- Redis Server corriendo en localhost:6379

## 🛠️ Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Asegúrate de que Redis esté corriendo:
```bash
# En macOS con Homebrew:
brew services start redis

# En Linux:
sudo systemctl start redis

# O ejecutar Redis directamente:
redis-server
```

## 🏃‍♂️ Ejecutar la aplicación

### Modo desarrollo (puerto predeterminado 3000)
```bash
npm run start:dev
```

### Múltiples instancias en diferentes puertos
```bash
# Puerto 3001
npm run start:dev1

# Puerto 3002
npm run start:dev2

# Puerto 3003
npm run start:dev3

# Puerto 3004
npm run start:dev4

# Puerto 3005
npm run start:dev5
```

### Personalizar puerto manualmente
```bash
# Ejecutar en cualquier puerto específico
PORT=4000 npm run start:dev

# Ejemplo en Windows (PowerShell)
$env:PORT=4000; npm run start:dev

# Ejemplo en Windows (CMD)
set PORT=4000 && npm run start:dev
```

### Modo producción
```bash
npm run start:prod
```

🎯 **Cada instancia estará disponible en su puerto correspondiente:**
- **Puerto 3000**: http://localhost:3000 (predeterminado)
- **Puerto 3001**: http://localhost:3001
- **Puerto 3002**: http://localhost:3002
- **Puerto 3003**: http://localhost:3003
- **etc...**

### 💡 Casos de uso para múltiples instancias:

1. **🧪 Testing paralelo**: Probar diferentes configuraciones simultáneamente
2. **🔄 Load balancing**: Simular múltiples workers procesando jobs
3. **🎛️ Desarrollo**: Una instancia para desarrollo, otra para testing
4. **📊 Monitoreo**: Comparar comportamiento entre diferentes versiones
5. **🚀 Escalabilidad**: Simular un entorno de múltiples microservicios

### 📱 Ejemplo de uso múltiple:
```bash
# Terminal 1: Instancia principal de desarrollo
npm run start:dev1

# Terminal 2: Instancia para testing
npm run start:dev2

# Terminal 3: Instancia para demos
npm run start:dev3
```

Cada instancia tendrá:
- ✅ Su propia documentación Swagger personalizada
- ✅ Su propia cola de workers independiente  
- ✅ Logs diferenciados por puerto
- ✅ Conexión compartida a Redis (misma instancia)

## 📡 Endpoints

### 📚 Documentación Swagger

Toda la API está completamente documentada con Swagger UI, disponible en:
- **URL**: http://localhost:3000/api/docs
- **Documentación interactiva** con ejemplos de request/response
- **Validación de esquemas** en tiempo real
- **Ejemplos preconfigurados** para cada endpoint

### POST /workers/add-chuck-norris

Agrega un worker que obtendrá un chiste de Chuck Norris después de 10 segundos.

**Request:**
```bash
curl -X POST http://localhost:3000/workers/add-chuck-norris \
  -H "Content-Type: application/json" \
  -d '{"message": "Obteniendo chiste épico..."}'
```

**Response:**
```json
{
  "success": true,
  "message": "Worker agregado exitosamente",
  "jobId": "1",
  "executeAt": "2024-01-20T10:30:10.000Z",
  "description": "El worker obtendrá un chiste de Chuck Norris en 10 segundos y lo mostrará por consola"
}
```

### GET /workers/queue-info

Obtiene información detallada sobre el estado actual de la cola de workers.

**Request:**
```bash
curl -X GET http://localhost:3000/workers/queue-info
```

**Response:**
```json
{
  "name": "chuck-norris-queue",
  "waiting": 2,
  "active": 0,
  "completed": 5,
  "failed": 0,
  "delayed": 1,
  "jobs": [
    {
      "id": "1",
      "data": {
        "message": "Obteniendo chiste de Chuck Norris...",
        "timestamp": "2024-01-20T10:20:00.000Z"
      },
      "status": "delayed",
      "progress": 0
    }
  ]
}
```

## 🎯 Flujo de la aplicación

1. **Agregar Worker**: Envías una request al endpoint
2. **Cola Redis**: El trabajo se agrega a la cola con un retraso de 10 segundos
3. **Procesamiento**: Después de 10 segundos, el worker:
   - Llama a la API de Chuck Norris
   - Obtiene un chiste aleatorio
   - Muestra el resultado por consola con formato bonito

## 📝 Logs de ejemplo

```
✅ Worker agregado con ID: 1
⏰ Se ejecutará en 10 segundos...

🎭 ======== EJECUTANDO WORKER ========
🆔 Job ID: 1
💬 Mensaje: Obteniendo chiste épico...
⏰ Timestamp: 2024-01-20T10:30:00.000Z
=====================================

🌐 Llamando a la API de Chuck Norris...
✅ Respuesta recibida exitosamente

🎉 ======== CHISTE DE CHUCK NORRIS ========
🔗 URL: https://api.chucknorris.io/jokes/O2rh2T35Q_CepHY5hLUvZg
🆔 ID: O2rh2T35Q_CepHY5hLUvZg
📅 Creado: 2020-01-05 13:42:26.194739
😂 CHISTE: "Isla Nublar and Isla Sorna are Chuck Norris' vacation islands"
=========================================
```

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests con cobertura
npm run test:cov

# Tests e2e
npm run test:e2e
```

## 📁 Estructura del proyecto

```
src/
├── main.ts                    # Punto de entrada
├── app.module.ts              # Módulo principal
└── worker/
    ├── worker.module.ts       # Módulo del worker
    ├── worker.controller.ts   # Controlador con endpoints
    ├── chuck-norris.service.ts # Servicio para API calls
    └── chuck-norris.processor.ts # Procesador de la cola
```

## 🔧 Scripts disponibles

### Ejecutar aplicación
- `npm run start` - Ejecutar en modo normal
- `npm run start:dev` - Ejecutar en modo desarrollo puerto 3000 (con watch)
- `npm run start:dev1` - Ejecutar en puerto 3001 (con watch)
- `npm run start:dev2` - Ejecutar en puerto 3002 (con watch)  
- `npm run start:dev3` - Ejecutar en puerto 3003 (con watch)
- `npm run start:dev4` - Ejecutar en puerto 3004 (con watch)
- `npm run start:dev5` - Ejecutar en puerto 3005 (con watch)
- `npm run start:debug` - Ejecutar en modo debug
- `npm run start:prod` - Ejecutar en modo producción

### Desarrollo y testing
- `npm run build` - Compilar la aplicación
- `npm run lint` - Ejecutar linter
- `npm run test` - Ejecutar tests
- `npm run test:watch` - Ejecutar tests en modo watch
- `npm run test:cov` - Ejecutar tests con cobertura

## 🐳 Redis con Docker (opcional)

Si no tienes Redis instalado, puedes ejecutarlo con Docker:

```bash
docker run --name redis-chuck -p 6379:6379 -d redis:alpine
```

## 🎉 ¡Listo!

Tu aplicación NestJS con Bull Queue está lista para procesar chistes de Chuck Norris de manera asíncrona. ¡Disfruta los chistes épicos! 🥋 