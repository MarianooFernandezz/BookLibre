# BookLibre - Sistema de Intercambio de Libros

## Descripción del Proyecto
**BookLibre** es una plataforma orientada al intercambio de libros. Permite a los usuarios actuar como lectores, publicadores o ambos, facilitando el préstamo y la reserva de libros. La aplicación incentiva la participación a través de un sistema de puntuación llamado **BiblioKarmas**, que pondera el nivel de lectura y contribución de cada usuario.

## Tecnologías Utilizadas
* **Framework Backend:** Spring Boot (Kotlin)
* **API:** REST y GraphQL (con Netflix DGS)
* **Persistencia de Datos:** 
    * Relacional: PostgreSQL (Mapeo ORM con Hibernate/Spring Data JPA)
    * NoSQL Documental: MongoDB (Mapeo con Spring Boot)
    * Caché / Clave-Valor: Redis (Valkey)
* **Autenticación y Seguridad:** JWT (JSON Web Tokens)
* **Despliegue (Deploy):** Render y MongoDB Atlas (Cloud)

## Arquitectura y Patrones de Diseño
El núcleo del sistema implementa un **Patrón Strategy** para manejar de forma dinámica las diferentes categorías y reglas de negocio aplicables a los libros disponibles en la plataforma. 

### Estrategias de Clasificación (`BookTypeStrategy`)
El dominio mapea las siguientes estrategias para calcular los **BiblioKarmas** sumados por cada día de reserva (base de 5 puntos + plus según tipo):
* **Common (Común):** El plus se calcula como la cantidad de páginas del libro multiplicada por 5 si el usuario tiene menos de 1000 BiblioKarmas, o por 2 en caso contrario.
* **Dedication (Con Dedicatoria):** El plus se calcula como 200 + (10 * cantidad de reservas que tiene el libro).
* **Collectable (Coleccionable):** El plus es la quinta parte de los BiblioKarmas actuales del usuario (redondeado hacia arriba) + la cantidad de páginas del libro.

---

## Modelado de Entidades y Base de Datos

### Base de Datos Relacional (PostgreSQL)
Se utiliza para la gestión estructurada de usuarios, reservas y lógica transaccional.
* **Manejo de Casos de Uso Avanzados (Vistas, Triggers, Functions o Constraints):**
  1. Conocer los libros reservados por un usuario en el año corriente.
  2. Llevar un log/auditoría de actualizaciones de puntaje de libros (fecha, valor nuevo, valor anterior).
  3. Identificar usuarios con más de N reservas.
  4. Garantizar a nivel de base de datos que los BiblioKarmas de un usuario nunca sean nulos.
  5. Listar usuarios con más de 2 reservas devueltas.

### Base de Datos NoSQL Documental (MongoDB)
Se utiliza para almacenar la colección de libros y sus detalles, así como un registro (log) de eventos.
* **Estrategia de Sharding y Replicación:** Diseñado originalmente con un clúster de dos *shards* y un *replica set* de tres instancias. (Para el entorno cloud gratuito, se utiliza MongoDB Atlas).
* **Log de Clicks:** Registra fecha, hora, usuario y libro cada vez que se visualiza el detalle de un libro.
* **Consultas Implementadas:**
  * Libro más clickeado.
  * Cantidad de libros coleccionables.
  * Libros con calificación promedio mayor a 4.
  * Libros con al menos 3 reservas activas.
  * Libros con todas sus reservas cumplidas (devueltos).

### Sistema de Caché (Redis)
Se implementa una capa de caché en memoria para optimizar la performance de la aplicación.
* **Ranking de Libros Populares:** El Home lee el *Top 10* de libros más clickeados directamente desde Redis, buscando un mínimo de 6 elementos en caché para asegurar latencia mínima (con *fallback* a MongoDB en caso de *cache miss*).
* **Actualización:** El conteo se actualiza en tiempo real en Redis ante cada click.
* **TTL (Time To Live):** Configurado para purgar datos obsoletos.

---

## Interfaz de Usuario y Casos de Uso

La aplicación cuenta con una interfaz web desktop que cubre los siguientes flujos:
1. **Login y Registro:** Validado y asegurado mediante JWT.
2. **Home/Búsqueda:** Búsqueda y filtrado de libros según disponibilidad (fechas) y otros parámetros.
3. **Detalle de Libro:** Visualización de información completa, reseñas recientes y cálculo de BiblioKarmas esperados.
4. **Perfil de Usuario:** Visualización de datos, BiblioKarmas acumulados y gestión de libros publicados.
5. **Edición/Alta de Libro:** Formularios para agregar y actualizar la información de un libro.
6. **Gestión de Préstamos:** Listados de "Prestados a mí" (con opción a calificar) y "Prestados por mí".

---

## API GraphQL (Netflix DGS)

La API GraphQL convive con la REST y expone consultas avanzadas para tableros de control (KPIs):
* **Tasa de Conversión:** Cruza el *Top 5* de libros clickeados (Redis) con las reservas reales (PostgreSQL) para devolver (Reservas / Clicks).
* **Leaderboard de Comunidad:** *Top 5* de usuarios con más BiblioKarmas, utilizando caché en Redis con TTL y *fallback* a PostgreSQL.
* **Estado de Salud del Catálogo:** Clasifica los libros en 4 *buckets* disjuntos: Prestados (reserva vigente), Disponibles Nunca Reservados, Disponibles Reservados a Futuro, y Disponibles Devueltos.
* **Análisis de Calificaciones:** Promedio ponderado de calificaciones agrupado por el tipo de libro (Común, Dedicatoria, Coleccionable).
* **Feed de Actividad Reciente:** Unifica las últimas altas de libros (`createdAt`) y las últimas reservas confirmadas en una lista heterogénea (Top 5 en orden cronológico).

---

## Despliegue en la Nube (Cloud Deploy)

La aplicación monolítica políglota está desplegada utilizando una combinación de servicios en la nube:
* **Web Service:** Aplicación Spring Boot alojada en **Render**.
* **Base de Datos Relacional:** **PostgreSQL** gestionado en Render.
* **Base de Datos NoSQL:** **MongoDB Atlas** (Capa gratuita).
* **Caché:** **Redis** gestionado en Render.
* **Seguridad:** Variables de entorno y secretos configurados en la plataforma, sin credenciales expuestas en el código fuente.

---

## Guía de Ejecución Local (Entorno de Desarrollo)

Para levantar el entorno completo de desarrollo de forma local, se detallan los procedimientos para correr los entornos tanto de forma nativa mediante IDEs como utilizando contenedores Docker.

### 1. Backend (Spring Boot) - IntelliJ IDEA

El desarrollo y depuración de la lógica de negocio se gestiona desde el backend estructurado en Kotlin.

#### Opción A: Ejecución desde el IDE
1. Abrir la carpeta raíz del backend en **IntelliJ IDEA**.
2. Sincronizar el proyecto para descargar las dependencias definidas en el archivo de construcción de **Gradle**.
3. Localizar la clase principal del ciclo de vida (marcada con la anotación `@SpringBootApplication`) y ejecutarla. El servicio iniciará de manera nativa y expondrá la API en el puerto `8080`.

#### Opción B: Ejecución mediante Docker
El archivo de configuración utiliza una estrategia multi-stage para compilar con Gradle 8.5 y empaquetar una imagen limpia basada en Eclipse Temurin 21 (JRE).

```bash
# Construir la imagen del backend omitiendo las pruebas unitarias
docker build -t booklibre-backend .

# Levantar el contenedor exponiendo el puerto estándar de Spring Boot
docker run -p 8080:8080 booklibre-backend
```

### 2. Frontend (React) - Visual Studio Code

La aplicación cliente se administra y edita principalmente sobre el entorno de VS Code.

#### Opción A: Ejecución desde el IDE
1. Abrir el directorio del frontend en **Visual Studio Code**.
2. Abrir una terminal integrada e instalar las dependencias necesarias resolviendo posibles conflictos de compatibilidad:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Iniciar el servidor local de desarrollo:
   ```bash
   npm run dev
   ```
4. El cliente estará accesible en el navegador en la dirección `http://localhost:5173`.

#### Opción B: Ejecución mediante Docker Compose
El entorno de desarrollo se encuentra orquestado para poder aislar la ejecución de Node.js de forma inmediata mediante contenedores ligeros basados en Alpine.

```bash
# Inicializar el stage de desarrollo (dev) integrado con Docker Compose
docker compose up dev
```
Este comando mapeará el entorno de ejecución sobre el puerto `5173`. Para entornos de producción, el archivo compila de manera automatizada la carpeta de distribución (`dist`) y la monta sobre una instancia optimizada de un servidor Nginx expuesta en el puerto `80`.
