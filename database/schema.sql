CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(100) UNIQUE NOT NULL,
  contrasena VARCHAR(255) NOT NULL,
  rol ENUM('cliente','admin') DEFAULT 'cliente'
);

CREATE TABLE mesas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  capacidad INT NOT NULL,
  disponible BOOLEAN DEFAULT TRUE
);

CREATE TABLE reservas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT,
  mesa_id INT,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  comensales INT NOT NULL,
  estado ENUM('pendiente','confirmada','cancelada') DEFAULT 'pendiente',
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
  FOREIGN KEY (mesa_id) REFERENCES mesas(id)
);