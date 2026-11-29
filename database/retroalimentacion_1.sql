-- =====================================================================
-- Cambios al modelo E-R por la retroalimentación N° 1 de la contraparte
-- Autor: Germán Cárdenas — módulo Colaborador + datos
--
-- Ejecutar DESPUÉS de modelo.sql:
--   mysql -u root -p < database/retroalimentacion_1.sql
-- =====================================================================

USE plataforma_investigacion;

-- ---------------------------------------------------------------------
-- USUARIO: perfil académico público (filiación y difusión académica)
-- ---------------------------------------------------------------------
ALTER TABLE usuario
  ADD COLUMN facultad      VARCHAR(150),
  ADD COLUMN carrera       VARCHAR(150),
  ADD COLUMN posgrado      VARCHAR(150),
  ADD COLUMN orcid         VARCHAR(255),
  ADD COLUMN researchgate  VARCHAR(255);

-- Asignaturas que dicta el investigador (1:N)
CREATE TABLE asignatura_usuario (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id  INT NOT NULL,
  nombre      VARCHAR(150) NOT NULL,
  CONSTRAINT fk_asig_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- PROYECTO: resumen, resultados e impacto esperado; banner de destacados
-- ---------------------------------------------------------------------
ALTER TABLE proyecto
  ADD COLUMN resumen              TEXT,
  ADD COLUMN resultados_esperados TEXT,
  ADD COLUMN impacto_esperado     TEXT,
  ADD COLUMN destacado            BOOLEAN NOT NULL DEFAULT FALSE;

-- PARTICIPACION.funcion ahora distingue 'coinvestigador' y 'colaborador'
ALTER TABLE participacion
  ADD CONSTRAINT ck_participacion_funcion CHECK (funcion IN ('coinvestigador', 'colaborador'));

-- ---------------------------------------------------------------------
-- ODS: catálogo de los 17 Objetivos de Desarrollo Sostenible (N:M con proyecto)
-- ---------------------------------------------------------------------
CREATE TABLE ods (
  numero  TINYINT PRIMARY KEY,
  nombre  VARCHAR(100) NOT NULL,
  color   CHAR(7) NOT NULL
);

CREATE TABLE proyecto_ods (
  proyecto_id  INT NOT NULL,
  ods_numero   TINYINT NOT NULL,
  PRIMARY KEY (proyecto_id, ods_numero),
  CONSTRAINT fk_pods_proyecto FOREIGN KEY (proyecto_id) REFERENCES proyecto(id) ON DELETE CASCADE,
  CONSTRAINT fk_pods_ods      FOREIGN KEY (ods_numero)  REFERENCES ods(numero)
);

-- ---------------------------------------------------------------------
-- ARTICULO_RELEVANTE: hasta 10 artículos relacionados por proyecto
-- (el límite de 10 se valida en la aplicación)
-- ---------------------------------------------------------------------
CREATE TABLE articulo_relevante (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  proyecto_id  INT NOT NULL,
  titulo       VARCHAR(300) NOT NULL,
  url          VARCHAR(500) NOT NULL,
  CONSTRAINT fk_art_proyecto FOREIGN KEY (proyecto_id) REFERENCES proyecto(id) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- PUBLICACION: publicaciones destacadas del portal público
-- ---------------------------------------------------------------------
CREATE TABLE publicacion (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  titulo       VARCHAR(300) NOT NULL,
  autores      VARCHAR(300) NOT NULL,
  revista      VARCHAR(200),
  anio         SMALLINT,
  resumen      TEXT NOT NULL,
  imagen_url   VARCHAR(500),
  url          VARCHAR(500) NOT NULL,
  proyecto_id  INT NULL,
  destacada    BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_pub_proyecto FOREIGN KEY (proyecto_id) REFERENCES proyecto(id) ON DELETE SET NULL
);

-- ---------------------------------------------------------------------
-- HITO: puntos de control del proyecto (RF-11), se muestran en la carta Gantt
-- ---------------------------------------------------------------------
CREATE TABLE hito (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  proyecto_id  INT NOT NULL,
  nombre       VARCHAR(150) NOT NULL,
  fecha        DATE NOT NULL,
  cumplido     BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_hito_proyecto FOREIGN KEY (proyecto_id) REFERENCES proyecto(id) ON DELETE CASCADE
);

-- =====================================================================
-- DATOS DE PRUEBA (mismos que frontend/db.json)
-- =====================================================================
INSERT INTO ods (numero, nombre, color) VALUES
  (1,'Fin de la pobreza','#E5243B'), (2,'Hambre cero','#DDA63A'), (3,'Salud y bienestar','#4C9F38'),
  (4,'Educación de calidad','#C5192D'), (5,'Igualdad de género','#FF3A21'), (6,'Agua limpia y saneamiento','#26BDE2'),
  (7,'Energía asequible y no contaminante','#FCC30B'), (8,'Trabajo decente y crecimiento económico','#A21942'),
  (9,'Industria, innovación e infraestructura','#FD6925'), (10,'Reducción de las desigualdades','#DD1367'),
  (11,'Ciudades y comunidades sostenibles','#FD9D24'), (12,'Producción y consumo responsables','#BF8B2E'),
  (13,'Acción por el clima','#3F7E44'), (14,'Vida submarina','#0A97D9'), (15,'Vida de ecosistemas terrestres','#56C02B'),
  (16,'Paz, justicia e instituciones sólidas','#00689D'), (17,'Alianzas para lograr los objetivos','#19486A');

UPDATE usuario SET facultad = 'Facultad de Educación', carrera = 'Pedagogía en Educación Básica',
  posgrado = 'Magíster en Educación', orcid = 'https://orcid.org/0000-0002-1825-0097' WHERE id = 2;
UPDATE usuario SET facultad = 'Facultad de Ingeniería', carrera = 'Ingeniería Civil en Informática',
  researchgate = 'https://www.researchgate.net/' WHERE id = 3;
UPDATE usuario SET carrera = 'Psicología' WHERE id = 4;
UPDATE usuario SET carrera = 'Ingeniería en Estadística' WHERE id = 5;

INSERT INTO asignatura_usuario (usuario_id, nombre) VALUES
  (2,'Metodología de la investigación'), (2,'Evaluación educativa'),
  (3,'Inteligencia artificial'), (3,'Ingeniería web');

UPDATE proyecto SET destacado = TRUE,
  resumen = 'Estudio de los hábitos de estudio de estudiantes de primer año mediante encuestas y registros académicos, para identificar prácticas asociadas a un mejor rendimiento.',
  resultados_esperados = 'Caracterización de los hábitos de estudio y su relación con las notas del primer semestre.',
  impacto_esperado = 'Orientar los programas de acompañamiento estudiantil de la universidad.'
WHERE id = 1;
UPDATE proyecto SET destacado = TRUE,
  resumen = 'Implementación y evaluación de herramientas de inteligencia artificial como apoyo docente en escuelas rurales de la región de Ñuble.',
  resultados_esperados = 'Medición del uso de las herramientas y de su efecto en el aprendizaje.',
  impacto_esperado = 'Reducir brechas de acceso a tecnología educativa en sectores rurales.'
WHERE id = 2;

INSERT INTO participacion (id, proyecto_id, usuario_id, funcion, fecha_ingreso) VALUES
  (4, 1, 3, 'coinvestigador', '2026-09-01');

INSERT INTO proyecto_ods (proyecto_id, ods_numero) VALUES (1,4), (2,4), (2,9), (2,10), (3,6);

INSERT INTO articulo_relevante (proyecto_id, titulo, url) VALUES
  (1, 'Artículo de ejemplo sobre hábitos de estudio', 'https://example.org/articulo-habitos');

INSERT INTO publicacion (id, titulo, autores, revista, anio, resumen, imagen_url, url, proyecto_id, destacada) VALUES
  (1,'Publicación de ejemplo: hábitos de estudio y rendimiento en primer año','Ana Pérez, Luis Muñoz','Revista de ejemplo en Educación',2026,
     'Texto de ejemplo para el resumen del artículo.','','https://example.org/publicacion-1',1,TRUE),
  (2,'Publicación de ejemplo: inteligencia artificial en escuelas rurales','Luis Muñoz','Revista de ejemplo en Tecnología Educativa',2026,
     'Texto de ejemplo para el resumen del artículo.','','https://example.org/publicacion-2',2,TRUE),
  (3,'Publicación de ejemplo no destacada','Ana Pérez','Revista de ejemplo',2025,
     'Esta publicación no aparece en el banner porque no está destacada.','','https://example.org/publicacion-3',NULL,FALSE);

INSERT INTO hito (id, proyecto_id, nombre, fecha, cumplido) VALUES
  (1, 1, 'Aprobación del comité de ética', '2026-11-30', FALSE),
  (2, 1, 'Entrega del informe final', '2027-02-28', FALSE);
