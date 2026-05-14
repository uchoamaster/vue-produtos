-- Criação das tabelas e dados iniciais para o banco produtos_db
-- Garante que o cliente MySQL leia este arquivo como UTF-8 antes de qualquer INSERT
SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;
ALTER DATABASE produtos_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  color VARCHAR(7) NOT NULL DEFAULT '#6366f1',
  icon VARCHAR(50) NOT NULL DEFAULT 'tag',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  category_id INT,
  image_url VARCHAR(500),
  sku VARCHAR(100) NOT NULL,
  status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_sku (sku),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dados iniciais de categorias
INSERT INTO categories (name, color, icon) VALUES
  ('Eletrônicos', '#3b82f6', 'cpu'),
  ('Vestuário', '#ec4899', 'shirt'),
  ('Alimentação', '#f59e0b', 'apple'),
  ('Casa e Jardim', '#10b981', 'home'),
  ('Esportes', '#8b5cf6', 'activity');

-- Dados iniciais de produtos
INSERT INTO products (name, description, price, stock, category_id, sku, status) VALUES
  ('Smartphone Galaxy X20', 'Smartphone premium com 128GB de armazenamento e câmera de 50MP', 2499.90, 50, 1, 'ELET-001', 'active'),
  ('Notebook Pro 15"', 'Notebook para desenvolvimento com SSD 512GB e 16GB RAM', 5999.90, 20, 1, 'ELET-002', 'active'),
  ('Fone Bluetooth ANC', 'Fone de ouvido com cancelamento de ruído ativo', 399.90, 80, 1, 'ELET-003', 'active'),
  ('Camiseta Básica Premium', 'Camiseta 100% algodão egipcio - disponível em várias cores', 79.90, 200, 2, 'VEST-001', 'active'),
  ('Calça Jeans Slim', 'Calça jeans slim fit de alta qualidade', 189.90, 120, 2, 'VEST-002', 'active'),
  ('Whey Protein 1kg', 'Suplemento proteico sabor chocolate - 30 doses', 149.90, 150, 3, 'ALIM-001', 'active'),
  ('Tênis Runner Pro', 'Tênis para corrida com amortecimento avançado', 349.90, 75, 5, 'ESPO-001', 'active'),
  ('Conjunto de Panelas Inox', 'Conjunto com 5 panelas de aço inox tripla camada', 499.90, 30, 4, 'CASA-001', 'active'),
  ('Smartwatch Fit X', 'Relógio inteligente com monitor cardíaco e GPS', 899.90, 40, 1, 'ELET-004', 'inactive');
