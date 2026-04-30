CREATE DATABASE tienda_saana;
USE tienda_saana;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    correo VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);

SELECT * FROM usuarios;
DELETE FROM usuarios WHERE id IS NULL;
