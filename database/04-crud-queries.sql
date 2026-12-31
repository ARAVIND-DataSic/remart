-- ReMart CRUD examples
-- The complete demonstration is wrapped in a transaction and rolled back.
-- Replace the example values and IDs before use.

BEGIN;

-- CREATE: Insert category.
INSERT INTO categories (name) VALUES ('Example Category');

-- CREATE: Insert product using an existing seller.
INSERT INTO products (
    seller_id, category_id, title, description, price,
    condition, usage_months, location, status
)
VALUES (
    (SELECT id FROM users ORDER BY id LIMIT 1),
    (SELECT id FROM categories WHERE name = 'Example Category'),
    'Example Product',
    'Example description',
    1000.00,
    'GOOD',
    12,
    'Chennai',
    'AVAILABLE'
);

-- CREATE: Insert product image.
INSERT INTO product_images (product_id, image_url, sort_order)
VALUES (
    (SELECT id FROM products WHERE title = 'Example Product' ORDER BY id DESC LIMIT 1),
    '/uploads/example-product.jpg',
    0
);

-- CREATE: Add product to wishlist.
INSERT INTO wishlists (user_id, product_id)
VALUES (
    (SELECT id FROM users ORDER BY id LIMIT 1),
    (SELECT id FROM products WHERE title = 'Example Product' ORDER BY id DESC LIMIT 1)
);

-- READ: Get user profile.
SELECT id, name, email, phone, location, created_at, updated_at
FROM users
WHERE id = (SELECT id FROM users ORDER BY id LIMIT 1);

-- READ: Get product details.
SELECT p.*, u.name AS seller_name, c.name AS category_name
FROM products p
JOIN users u ON u.id = p.seller_id
JOIN categories c ON c.id = p.category_id
WHERE p.id =
    (SELECT id FROM products WHERE title = 'Example Product' ORDER BY id DESC LIMIT 1);

-- READ: Get seller details.
SELECT id, name, email, phone, location, created_at
FROM users
WHERE id = (SELECT id FROM users ORDER BY id LIMIT 1);

-- READ: Get product images.
SELECT id, product_id, image_url, sort_order
FROM product_images
WHERE product_id =
    (SELECT id FROM products WHERE title = 'Example Product' ORDER BY id DESC LIMIT 1)
ORDER BY sort_order;

-- READ: Get wishlist.
SELECT w.id, w.created_at, p.id AS product_id, p.title, p.price
FROM wishlists w
JOIN products p ON p.id = w.product_id
WHERE w.user_id = (SELECT id FROM users ORDER BY id LIMIT 1)
ORDER BY w.created_at DESC;

-- UPDATE: Update user profile.
UPDATE users
SET name = 'Updated Name', phone = '9876543210', location = 'Coimbatore'
WHERE id = (SELECT id FROM users ORDER BY id LIMIT 1);

-- UPDATE: Update product information.
UPDATE products
SET title = 'Updated Example Product',
    description = 'Updated example description',
    condition = 'LIKE_NEW',
    usage_months = 6,
    location = 'Coimbatore'
WHERE title = 'Example Product';

-- UPDATE: Update product price.
UPDATE products
SET price = 1250.00
WHERE title = 'Updated Example Product';

-- UPDATE: Mark product as sold.
UPDATE products
SET status = 'SOLD'
WHERE title = 'Updated Example Product';

-- DELETE: Remove wishlist item.
DELETE FROM wishlists
WHERE user_id = (SELECT id FROM users ORDER BY id LIMIT 1)
  AND product_id =
      (SELECT id FROM products WHERE title = 'Updated Example Product');

-- DELETE: Delete product image.
-- This example is for an image not deleted by the product cascade above.
DELETE FROM product_images
WHERE product_id =
    (SELECT id FROM products WHERE title = 'Example Product')
  AND sort_order = 0;

-- DELETE: Delete a product.
DELETE FROM products
WHERE title = 'Updated Example Product';

ROLLBACK;
