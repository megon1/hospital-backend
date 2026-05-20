# 🏥 Sistema de Gestión Hospitalaria — Backend

API REST desarrollada con **Node.js + Express + Sequelize** para gestionar pacientes, médicos, departamentos, citas, hospitalizaciones, tratamientos y enfermería.

---

## 📁 Estructura del Proyecto

```
hospital-backend/
├── config/
│   └── database.js          # Configuración de Sequelize (SQLite / PostgreSQL)
├── models/
│   ├── index.js             # Centraliza modelos y define TODAS las asociaciones
│   ├── Departamento.js
│   ├── Medico.js
│   ├── Paciente.js          ← CRUD completo implementado
│   ├── HistorialMedico.js
│   ├── CitaMedica.js
│   ├── Hospitalizacion.js   # Contiene: Sala y Cama
│   ├── Tratamiento.js
│   └── Enfermeria.js        # Contiene: Enfermero y TurnoEnfermeria
├── controllers/
│   └── pacienteController.js  # Lógica CRUD de Paciente
├── routes/
│   ├── pacientes.js           # Rutas CRUD de Paciente (completas)
│   ├── medicos.js             # Rutas CRUD de Médico
│   └── otros.js               # Rutas: Departamentos, Citas, Salas, Camas,
│                              #         Tratamientos, Enfermeros
├── .env.example               # Variables de entorno de ejemplo
├── index.js                   # Punto de entrada principal
└── package.json
```

---

## ⚙️ Instalación y Puesta en Marcha

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env
# Editar .env según tu entorno
```

### 3. Instalar el driver de base de datos

**SQLite (recomendado para desarrollo):**
```bash
npm install sqlite3
```

**PostgreSQL (para producción):**
```bash
npm install pg pg-hstore
```

### 4. Iniciar el servidor
```bash
node index.js
```

El servidor levanta en `http://localhost:3000`  
Sequelize sincroniza las tablas automáticamente al iniciar.

---

## 🗃️ Modelos y Relaciones

| Modelo            | Tabla               | Descripción                                      |
|-------------------|---------------------|--------------------------------------------------|
| `Paciente`        | `pacientes`         | DNI, historia clínica, datos personales y emergencia |
| `HistorialMedico` | `historiales_medicos` | 1:1 con Paciente — alergias, antecedentes, sangre |
| `Medico`          | `medicos`           | Matrícula, especialidad, departamento principal  |
| `Departamento`    | `departamentos`     | Nombre, jefe de departamento (FK a Médico)       |
| `CitaMedica`      | `citas_medicas`     | Fecha, hora, paciente, médico, motivo, diagnóstico |
| `Sala`            | `salas`             | Nombre, capacidad, departamento                  |
| `Cama`            | `camas`             | Número, estado, paciente asignado                |
| `Tratamiento`     | `tratamientos`      | Descripción, tipo, dosis, asociado al historial  |
| `Enfermero`       | `enfermeros`        | Legajo, nombre                                   |
| `TurnoEnfermeria` | `turnos_enfermeria` | Enfermero + Sala + turno + horario               |

### Diagrama de relaciones simplificado
```
Departamento ──< Medico (N pertenecen a 1 depto principal)
Departamento ──< Sala
Departamento ──< CitaMedica
Medico ──< CitaMedica
Medico ──< Tratamiento (indicador)
Paciente ──1 HistorialMedico
Paciente ──< CitaMedica
Paciente ──< Cama (hospitalización)
HistorialMedico ──< Tratamiento
Sala ──< Cama
Enfermero ──< TurnoEnfermeria ──> Sala  (N:M con datos)
```

---

## 🔌 Endpoints de la API

### Pacientes — CRUD Completo

| Método | URL                          | Descripción                           |
|--------|------------------------------|---------------------------------------|
| GET    | `/api/pacientes`             | Listar todos los pacientes            |
| GET    | `/api/pacientes/buscar?dni=` | Buscar paciente por DNI               |
| GET    | `/api/pacientes/:id`         | Obtener paciente con historial y citas|
| POST   | `/api/pacientes`             | Crear paciente + historial médico     |
| PUT    | `/api/pacientes/:id`         | Actualizar datos del paciente         |
| DELETE | `/api/pacientes/:id`         | Eliminar paciente (historial en cascada)|

#### Body para POST /api/pacientes
```json
{
  "dni": "30123456",
  "nroHistoriaClinica": "HC-2024-001",
  "nombre": "Juan",
  "apellido": "Pérez",
  "fechaNacimiento": "1985-03-15",
  "direccion": "Av. Mitre 1234, Tucumán",
  "telefono": "0381-4123456",
  "contactoEmergenciaNombre": "María Pérez",
  "contactoEmergenciaTelefono": "0381-4654321",
  "contactoEmergenciaRelacion": "esposa",
  "grupoSanguineo": "A+",
  "alergias": "Penicilina"
}
```

### Otros Recursos

| Método            | URL                     |
|-------------------|-------------------------|
| GET/POST/PUT/DELETE | `/api/medicos/:id?`   |
| GET/POST/PUT/DELETE | `/api/departamentos/:id?` |
| GET/POST/PUT/DELETE | `/api/citas/:id?`     |
| GET/POST/PUT/DELETE | `/api/salas/:id?`     |
| GET/POST/PUT/DELETE | `/api/camas/:id?`     |
| GET/POST/PUT/DELETE | `/api/tratamientos/:id?` |
| GET/POST/PUT/DELETE | `/api/enfermeros/:id?` |

---

## 🛠️ Stack Tecnológico

- **Runtime**: Node.js v22
- **Framework**: Express 4
- **ORM**: Sequelize 6
- **Base de datos**: SQLite (dev) / PostgreSQL (prod)
- **Formato de respuesta**: JSON

---

## 📝 Notas del Examen

- El CRUD completo con controlador separado está implementado en **Paciente**
- El modelo **Médico** también tiene CRUD completo en su router
- Todos los demás modelos tienen las 5 rutas REST definidas y funcionales
- Las asociaciones cubren todas las relaciones del enunciado
- La creación de un Paciente genera automáticamente su HistorialMedico (1:1)
- La eliminación de un Paciente elimina su HistorialMedico en cascada
