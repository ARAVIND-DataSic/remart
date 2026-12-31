-- ReMart database test and reporting queries
-- Replace example numeric IDs in the parameterized examples before running.

SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;

SELECT table_name, column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public'
ORDER BY table_name, ordinal_position;

SELECT id, name FROM categories ORDER BY id;

SELECT id, name, email, phone, location, created_at, updated_at
FROM users ORDER BY id;

SELECT * FROM products WHERE status = 'AVAILABLE' ORDER BY created_at DESC;
SELECT * FROM products WHERE status = 'SOLD' ORDER BY created_at DESC;

SELECT p.id, p.title, p.price, p.status, u.name AS seller_name
FROM products p
JOIN users u ON u.id = p.seller_id
ORDER BY p.created_at DESC;

SELECT p.id, p.title, p.price, c.name AS category_name
FROM products p
JOIN categories c ON c.id = p.category_id
ORDER BY p.created_at DESC;

SELECT p.id AS product_id, p.title, pi.id AS image_id,
       pi.image_url, pi.sort_order
FROM products p
LEFT JOIN product_images pi ON pi.product_id = p.id
ORDER BY p.id, pi.sort_order;

-- Specific user, example user_id = 1.
SELECT * FROM products
WHERE seller_id = (SELECT id FROM users ORDER BY id LIMIT 1)
ORDER BY created_at DESC;

-- Specific user's wishlist, example user_id = 1.
SELECT p.*, w.created_at AS wishlisted_at
FROM wishlists w
JOIN products p ON p.id = w.product_id
WHERE w.user_id = (SELECT id FROM users ORDER BY id LIMIT 1)
ORDER BY w.created_at DESC;

SELECT * FROM products WHERE title ILIKE '%laptop%' ORDER BY created_at DESC;
SELECT * FROM products WHERE description ILIKE '%good%' ORDER BY created_at DESC;
SELECT * FROM products WHERE category_id = 1 ORDER BY created_at DESC;
SELECT * FROM products WHERE price BETWEEN 500 AND 5000 ORDER BY price ASC;
SELECT * FROM products WHERE location ILIKE '%Chennai%' ORDER BY created_at DESC;
SELECT * FROM products WHERE condition = 'GOOD' ORDER BY created_at DESC;
SELECT * FROM products ORDER BY price ASC;
SELECT * FROM products ORDER BY price DESC;
SELECT * FROM products ORDER BY created_at DESC;

-- Pagination: page 1, 10 rows per page.
SELECT * FROM products ORDER BY created_at DESC LIMIT 10 OFFSET 0;

-- Pagination: page 2, 10 rows per page.
SELECT * FROM products ORDER BY created_at DESC LIMIT 10 OFFSET 10;

SELECT COUNT(*) AS total_users FROM users;
SELECT COUNT(*) AS total_products FROM products;
SELECT COUNT(*) AS available_products FROM products WHERE status = 'AVAILABLE';
SELECT COUNT(*) AS sold_products FROM products WHERE status = 'SOLD';

SELECT c.id, c.name, COUNT(p.id) AS product_count
FROM categories c
LEFT JOIN products p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.name;
