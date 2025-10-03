CREATE TABLE marcas (
	marca_id BIGSERIAL PRIMARY KEY,
	nombre VARCHAR(50)
);

CREATE TABLE buses (
	bus_id BIGSERIAL PRIMARY  KEY ,
	numero_bus INTEGER,
	placa VARCHAR(7),
	fecha_creacion TIMESTAMP,
	caracteristicas TEXT,
	marca_id BIGSERIAL NOT NULL,
	is_active BOOLEAN,
	CONSTRAINT fk_marca FOREIGN KEY (marca_id) REFERENCES marcas(marca_id)
);

INSERT INTO marcas (nombre) VALUES
('Volvo'),
('Mercedes-Benz'),
('Scania'),
('Iveco'),
('Hino');

INSERT INTO buses (numero_bus, placa, fecha_creacion, caracteristicas, marca_id, is_active) VALUES
(101, 'ABC1234', '2022-01-15 10:30:00', 'Bus de dos pisos con aire acondicionado', 1, TRUE),
(102, 'XYZ5678', '2021-05-10 08:15:00', 'Bus urbano con 40 asientos', 2, TRUE),
(103, 'LMN3456', '2023-02-20 12:00:00', 'Bus interprovincial con TV y WiFi', 3, TRUE),
(104, 'QWE9876', '2020-09-05 07:45:00', 'Bus escolar con cinturones de seguridad', 4, FALSE),
(105, 'RTY5432', '2021-12-25 14:20:00', 'Bus turístico panorámico', 5, TRUE),
(106, 'JKL1122', '2022-06-30 09:00:00', 'Bus urbano articulado con rampa para discapacitados', 1, TRUE),
(107, 'GHJ3344', '2023-04-18 16:45:00', 'Bus interprovincial con asientos reclinables', 2, TRUE),
(108, 'BNM7788', '2020-11-11 11:11:00', 'Bus minivan de transporte rápido', 3, FALSE),
(109, 'PLK9000', '2021-08-22 18:30:00', 'Bus de larga distancia con baño', 4, TRUE),
(110, 'ZXC5566', '2022-10-01 06:50:00', 'Bus urbano eléctrico', 5, TRUE);

