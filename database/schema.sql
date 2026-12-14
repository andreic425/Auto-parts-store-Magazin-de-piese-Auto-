SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS piese_auto
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE piese_auto;

DROP TABLE IF EXISTS detalii_factura;
DROP TABLE IF EXISTS facturi;
DROP TABLE IF EXISTS piese;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume         VARCHAR(100) NOT NULL,
  email        VARCHAR(255) NOT NULL UNIQUE,
  parola_hash  VARCHAR(255) NOT NULL,
  totp_secret  VARCHAR(64) NULL,
  totp_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id   INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE piese (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id      INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  denumire     VARCHAR(100) NOT NULL,
  disponibila  BOOLEAN NOT NULL DEFAULT TRUE,
  stare        ENUM('noua', 'recond', 'second') NOT NULL DEFAULT 'noua',
  stoc         INT UNSIGNED NOT NULL DEFAULT 0,
  pret         DECIMAL(10,2) NOT NULL DEFAULT 0,
  descriere    TEXT NULL,
  imagine      VARCHAR(255) NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_piese_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_piese_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_piese_user (user_id)
);

CREATE TABLE IF NOT EXISTS facturi (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  numar_factura VARCHAR(50) NOT NULL UNIQUE,
  data_emiterii DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(30) NOT NULL DEFAULT 'emisa',
  total DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_facturi_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS detalii_factura (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  factura_id INT UNSIGNED NOT NULL,
  piesa_id INT UNSIGNED NULL,
  denumire_produs VARCHAR(200) NOT NULL,
  cantitate INT UNSIGNED NOT NULL DEFAULT 1,
  pret_unitar DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  CONSTRAINT fk_detalii_factura_factura
    FOREIGN KEY (factura_id) REFERENCES facturi(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_detalii_factura_piesa
    FOREIGN KEY (piesa_id) REFERENCES piese(id)
    ON DELETE SET NULL
);

INSERT INTO categorii (nume) VALUES
  ('Motor'),
  ('Frâne'),
  ('Electrice'),
  ('Caroserie'),
  ('Transmisie'),
  ('Răcire'),
  ('Interior'),
  ('Filtre');

-- Parola pentru ambii utilizatori: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Bibi Demo', 'bianca@piese-auto.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Iulian Demo', 'iulian@piese-auto.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

INSERT INTO piese (user_id, categorie_id, denumire, disponibila, stare, stoc, pret, descriere, imagine) VALUES
 (1, 2, 'Plăcuțe de frână Bosch', TRUE, 'noua', 4, 240,
  'Siguranță maximă pe șosea! Set premium Bosch pentru puntea față, compatibil VW Golf VII (2012-2020).\nBucură-te de o frânare absolut silențioasă, răspuns prompt la pedală și durabilitate extinsă cu uzură redusă.\nCalitate germană la super preț!',
  '/images/placute-frana.jpg'),
 (1, 3, 'Alternator Valeo', TRUE, 'recond', 1, 650,
  'Performanță ca în prima zi! Alternator original Valeo, recondiționat profesional și testat riguros pe stand.\nSpecial conceput pentru Renault Megane III 1.5 dCi. Asigură o încărcare perfect stabilă a bateriei și protejează întreaga instalație electrică.',
  '/images/alternator.jpg'),
 (1, 4, 'Oglindă retrovizoare stânga', TRUE, 'second', 3, 180,
  'Vizibilitate impecabilă fără compromisuri! Oglindă stânga originală în stare excelență, compatibilă cu gama BMW Seria 1 (E81-E88) și Seria 3 (E46-E93). Montaj rapid, reglaj perfect și aspect exterior îngrijit. O alegere inteligentă!',
  '/images/oglinda.jpeg'),
 (1, 1, 'Filtru de ulei Mann', TRUE, 'noua', 3, 45,
  'Filtru de ulei Mann-Filter de înaltă eficiență, conceput pentru reținerea optimă a impurităților din uleiul de motor. Asigură protecție avansată a pieselor în mișcare și menține performanțele optime ale motorului între schimburile de ulei.',
  '/images/filtru.jpeg'),
 (1, 4, 'Far dreapta VW Golf', FALSE, 'second', 2, 350,
  'Far original pentru partea dreaptă, compatibil cu modelul VW Golf. Stare bună de funcționare, cu dispersor clar și prinderi intacte, ideal pentru înlocuirea unei componente deteriorate.',
  '/images/far.jpeg'),
 (2, 8, 'Filtru de aer Bosch', TRUE, 'noua', 6, 60,
  'Filtru de aer Bosch pentru motoare pe benzină și diesel, compatibil cu mai multe modele VW și Audi.',
  '/images/filtru.jpeg'),
 (2, 1, 'Set curea distribuție', TRUE, 'noua', 2, 420,
  'Set complet de distribuție cu pompă de apă, ideal pentru motoare 1.9 TDI.',
  '/images/alternator.jpg');