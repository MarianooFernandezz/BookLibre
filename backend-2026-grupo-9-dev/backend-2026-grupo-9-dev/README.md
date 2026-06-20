[![build](https://github.com/phm-unsam/backend-2026-grupo-9/actions/workflows/build.yaml/badge.svg?branch=main)](https://github.com/phm-unsam/backend-2026-grupo-9/actions/workflows/build.yaml)
[![codecov](https://github.com/phm-unsam/backend-2026-grupo-9/blob/dev/.github/badges/jacoco.svg)](https://github.com/phm-unsam/backend-2026-grupo-9/blob/dev/.github/badges/jacoco.svg)

# Book Libre backend - Grupo 9
_Que la fuerza te acompañe… y que te devuelvan el libro en fecha._

Bienvenidos a BookLibre: una app para pedir, prestar y reclamar sin caer en el Lado Oscuro.

## Integrantes

- Martin Schubert
- Gustavo Tomás Muiños
- Mariano Fernandez
- Sebastian Coden
- Lucas Ezequiel Baez

## Tecnologias
- Kotlin + Springboot

### UML
![UML](assets/clase_uml.png)

### Componentes en la base de datos | Entrega 1

- Martin S. -> Evitar que los bibliokarmas de un usuario tomen un valor nulo en la base (por fuera de la interfaz de usuario).

```sql
UPDATE usuarios SET biblio_karmas = 0 WHERE biblio_karmas IS NULL;

ALTER TABLE usuarios
    ALTER COLUMN biblio_karmas SET NOT NULL,
    ALTER COLUMN biblio_karmas SET DEFAULT 0;
```

Mariano F. -> Llevar un control de las veces que un libro actualizó su puntaje, de manera de saber: a) la fecha en la que se actualizó, b) el nuevo valor y el anterior.
```sql
CREATE TABLE historial_puntajes (
    id SERIAL PRIMARY KEY,
    libro_id INT NOT NULL,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    puntaje_anterior DECIMAL(5,2),
    puntaje_nuevo DECIMAL(5,2),
    CONSTRAINT fk_libro_historial FOREIGN KEY (libro_id) REFERENCES libros(id) ON DELETE CASCADE
);

CREATE OR REPLACE FUNCTION loguear_cambio_puntaje()
RETURNS TRIGGER AS $$
DECLARE
    nuevo_promedio DECIMAL(5,2);
    viejo_promedio DECIMAL(5,2);
    id_del_libro INT;
BEGIN
    id_del_libro := NEW.book_id; 

    SELECT AVG(rating) INTO nuevo_promedio
    FROM reservaciones 
    WHERE book_id = id_del_libro AND rating IS NOT NULL;

    SELECT puntaje_nuevo INTO viejo_promedio
    FROM historial_puntajes
    WHERE libro_id = id_del_libro
    ORDER BY fecha_actualizacion DESC
    LIMIT 1;

    INSERT INTO historial_puntajes (libro_id, fecha_actualizacion, puntaje_anterior, puntaje_nuevo)
    VALUES (id_del_libro, CURRENT_TIMESTAMP, viejo_promedio, nuevo_promedio);

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_auditoria_puntaje_libro
AFTER UPDATE OF rating OR INSERT ON reservaciones 
FOR EACH ROW
WHEN (NEW.rating IS NOT NULL)
EXECUTE FUNCTION loguear_cambio_puntaje();

----------- queries de prueba ---------------------

SELECT id, book_id, rating FROM reservaciones LIMIT 5;
UPDATE reservaciones SET rating = 4.0 WHERE id = 1;
SELECT * FROM historial_puntajes;
UPDATE reservaciones SET rating = 4.0 WHERE id = 1;
SELECT * FROM historial_puntajes ORDER BY fecha_actualizacion DESC;
```
Gustavo Muiños -> Saber qué usuarios tienen más de N reservas.
```sql
CREATE FUNCTION usuarios_con_mas_de_n_reservas(n INT)
  RETURNS TABLE(id INT, full_name VARCHAR(255), email VARCHAR(255), total_reservas BIGINT)
  AS $$
  BEGIN
      RETURN QUERY
      SELECT u.id, u.full_name, u.email, COUNT(r.id)
      FROM usuarios u
      JOIN reservaciones r ON r.reader_id = u.id
      GROUP BY u.id, u.full_name, u.email
      HAVING COUNT(r.id) > n;
  END;
  $$ LANGUAGE plpgsql;
```

- Lucas B. -> Conocer los Libros que reservó un determinado usuario en el corriente año.

```sql
CREATE OR REPLACE VIEW libros_reservados_por_usuario_en_anio_actual AS
SELECT
    r.reader_id   AS id_usuario,
    l.id          AS id_libro,
    l.title       AS titulo,
    l.author      AS autor,
    r.from_date   AS fecha_reserva
FROM reservaciones r
         JOIN libros l ON l.id = r.book_id
WHERE EXTRACT(YEAR FROM r.from_date) = EXTRACT(YEAR FROM CURRENT_DATE);

-- Uso:
SELECT * FROM libros_reservados_por_usuario_en_anio_actual
WHERE id_usuario = 1;
```

- Sebastian C. -> Listar los usuarios que tengan más de 2 reservas devueltas.

```sql
SELECT u.id, u.full_name, u.email, COUNT(r.id) AS reservas_devueltas
FROM usuarios u
JOIN reservaciones r ON r.reader_id = u.id
WHERE r.until_date < CURRENT_DATE
GROUP BY u.id, u.full_name, u.email
HAVING COUNT(r.id) > 2;
```

### Componentes en la base de datos | Entrega 2

- Martin S. -> Saber qué libro es el más clickeado

```kt
    // response object
    data class BookClickCount(
        val id: String,
        val totalClicks: Long
    )
    
    // ──── op 1 ─────────────────────────────────
  @org.springframework.data.mongodb.repository.Aggregation(pipeline = [
    "{ '\$group':  { '_id':  '\$bookId', 'totalClicks':  { '\$sum':  1 } } }",
    "{ '\$sort': { 'totalCliks': -1 } }",
    "{ '\$limit': 1 }",

    ])
    
    // ──── op 2 mongoTemplate ───────────────────
    fun getMostClicked() {
        val aggregation = Aggregation.newAggregation(
            Aggregation.group("bookId").count().`as`("totalClicks"),
            Aggregation.sort(Sort.Direction.DESC, "totalClicks"),
            Aggregation.limit(1)
        )

        return mongoTemplate.aggregate(aggregation, "clicks", BookClickCount::class.java).mappedResults
    }
  ```

- Gustavo T. Muiños -> Saber cuántos libros son del tipo coleccionables.

```mongodb-json
db.libros.find({ "props.type._class": "com.BookLibre.domain.CollectableStrategy" }).count()
```

- Mariano F. -> Saber qué libros tienen al menos 3 reservas activas.
```kt
  db.libros.find({
  $expr: {
    $gte: [
      {
        $size: {
          $filter: {
            input: "$props.reservations",
            as: "res",
            cond: { $gte: ["$$res.until", new Date()] } 
          }
        }
      },
      3
    ]
  }})
```

- Lucas B. -> Saber qué libros tienen más de 4 puntos de calificación.

```kt
db.libros.find({
  $expr: {
    $gt: [
      { $avg: "$props.reservations.rating" },
      4
    ]
  }
})
```

- Sebastian C. -> Saber qué libros tienen todas las reservas cumplidas (ya devolvieron los libros).

```kt
db.libros.find({
  $expr: {
    $and: [
      { $gt: [{ $size: "$props.reservations" }, 0] },
      {
        $eq: [
          {
            $size: {
              $filter: {
                input: "$props.reservations",
                as: "res",
                cond: { $gte: ["$$res.until", new Date()] }
              }
            }
          },
          0
        ]
      }
    ]
  }
})
```
