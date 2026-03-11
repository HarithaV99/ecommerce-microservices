-- ═══════════════════════════════════════════════════
--  E-Commerce Microservices — DB Init
--  Author: Haritha Vankayalapati
-- ═══════════════════════════════════════════════════

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(150) UNIQUE NOT NULL,
    password    VARCHAR(255) NOT NULL,
    role        VARCHAR(20) DEFAULT 'USER',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id          BIGSERIAL PRIMARY KEY,
    name        VARCHAR(200) NOT NULL,
    description TEXT,
    price       DECIMAL(10,2) NOT NULL,
    stock       INTEGER DEFAULT 0,
    category    VARCHAR(100),
    image_url   VARCHAR(500),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id              BIGSERIAL PRIMARY KEY,
    user_id         BIGINT NOT NULL,
    total_amount    DECIMAL(10,2) NOT NULL,
    status          VARCHAR(30) DEFAULT 'PENDING',
    shipping_address TEXT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id          BIGSERIAL PRIMARY KEY,
    order_id    BIGINT REFERENCES orders(id),
    product_id  BIGINT NOT NULL,
    quantity    INTEGER NOT NULL,
    price       DECIMAL(10,2) NOT NULL
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
    id              BIGSERIAL PRIMARY KEY,
    order_id        BIGINT NOT NULL,
    amount          DECIMAL(10,2) NOT NULL,
    status          VARCHAR(30) DEFAULT 'PENDING',
    payment_method  VARCHAR(50),
    transaction_id  VARCHAR(100),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample products
INSERT INTO products (name, description, price, stock, category, image_url) VALUES
('MacBook Pro 14"',    'Apple M3 chip, 16GB RAM, 512GB SSD',          1999.99, 50,  'Electronics', 'https://via.placeholder.com/300x200?text=MacBook'),
('iPhone 15 Pro',      'A17 Pro chip, 256GB, Titanium',                1199.99, 100, 'Electronics', 'https://via.placeholder.com/300x200?text=iPhone'),
('Sony WH-1000XM5',   'Industry leading noise cancellation headphones', 349.99, 75,  'Audio',       'https://via.placeholder.com/300x200?text=Sony+Headphones'),
('Samsung 4K Monitor', '27" 4K UHD IPS Display, USB-C',               599.99, 30,  'Electronics', 'https://via.placeholder.com/300x200?text=Monitor'),
('Mechanical Keyboard','Logitech MX Keys, Wireless',                    129.99, 60,  'Accessories', 'https://via.placeholder.com/300x200?text=Keyboard'),
('Dell XPS 15',        'Intel i9, 32GB RAM, 1TB SSD',                 1799.99, 25,  'Electronics', 'https://via.placeholder.com/300x200?text=Dell+XPS');
