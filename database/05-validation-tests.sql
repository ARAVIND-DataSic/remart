-- ReMart database validation tests
-- All work is isolated in one transaction and is rolled back at the end.

BEGIN;

-- 1. Duplicate email: expected PASS (unique_violation).
DO $$
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Validation User', 'duplicate@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location');
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Duplicate User', 'duplicate@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location');
    RAISE EXCEPTION 'FAIL: duplicate email was accepted';
EXCEPTION
    WHEN unique_violation THEN
        RAISE NOTICE 'PASS: Duplicate email - rejected by unique constraint';
END;
$$;

-- 2. Duplicate category: expected PASS (unique_violation).
DO $$
BEGIN
    INSERT INTO categories (name) VALUES ('Validation Category');
    INSERT INTO categories (name) VALUES ('Validation Category');
    RAISE EXCEPTION 'FAIL: duplicate category was accepted';
EXCEPTION
    WHEN unique_violation THEN
        RAISE NOTICE 'PASS: Duplicate category - rejected by unique constraint';
END;
$$;

-- 3. Negative product price: expected PASS (check_violation).
DO $$
DECLARE
    v_user_id BIGINT;
    v_category_id BIGINT;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Negative Price User', 'negative-price@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;
    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (v_user_id, v_category_id, 'Negative Price', 'Test', -1.00, 'GOOD', 0, 'Test');
    RAISE EXCEPTION 'FAIL: negative price was accepted';
EXCEPTION
    WHEN check_violation THEN
        RAISE NOTICE 'PASS: Negative product price - rejected';
END;
$$;

-- 4. Zero product price: expected PASS (check_violation).
DO $$
DECLARE
    v_user_id BIGINT;
    v_category_id BIGINT;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Zero Price User', 'zero-price@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;
    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (v_user_id, v_category_id, 'Zero Price', 'Test', 0.00, 'GOOD', 0, 'Test');
    RAISE EXCEPTION 'FAIL: zero price was accepted';
EXCEPTION
    WHEN check_violation THEN
        RAISE NOTICE 'PASS: Zero product price - rejected';
END;
$$;

-- 5. Negative usage months: expected PASS (check_violation).
DO $$
DECLARE
    v_user_id BIGINT;
    v_category_id BIGINT;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Negative Usage User', 'negative-usage@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;
    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (v_user_id, v_category_id, 'Negative Usage', 'Test', 100.00, 'GOOD', -1, 'Test');
    RAISE EXCEPTION 'FAIL: negative usage months was accepted';
EXCEPTION
    WHEN check_violation THEN
        RAISE NOTICE 'PASS: Negative usage months - rejected';
END;
$$;

-- 6. Invalid product condition: expected PASS (check_violation).
DO $$
DECLARE
    v_user_id BIGINT;
    v_category_id BIGINT;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Condition User', 'condition@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;
    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (v_user_id, v_category_id, 'Bad Condition', 'Test', 100.00, 'BROKEN', 0, 'Test');
    RAISE EXCEPTION 'FAIL: invalid condition was accepted';
EXCEPTION
    WHEN check_violation THEN
        RAISE NOTICE 'PASS: Invalid product condition - rejected';
END;
$$;

-- 7. Invalid product status: expected PASS (check_violation).
DO $$
DECLARE
    v_user_id BIGINT;
    v_category_id BIGINT;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Status User', 'status@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;
    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location, status)
    VALUES (v_user_id, v_category_id, 'Bad Status', 'Test', 100.00, 'GOOD', 0, 'Test', 'RESERVED');
    RAISE EXCEPTION 'FAIL: invalid status was accepted';
EXCEPTION
    WHEN check_violation THEN
        RAISE NOTICE 'PASS: Invalid product status - rejected';
END;
$$;

-- 8. Invalid seller ID: expected PASS (foreign_key_violation).
DO $$
DECLARE
    v_category_id BIGINT;
BEGIN
    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (9223372036854770000, v_category_id, 'Bad Seller', 'Test', 100.00, 'GOOD', 0, 'Test');
    RAISE EXCEPTION 'FAIL: invalid seller ID was accepted';
EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'PASS: Invalid seller ID - rejected';
END;
$$;

-- 9. Invalid category ID: expected PASS (foreign_key_violation).
DO $$
DECLARE
    v_user_id BIGINT;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Category FK User', 'category-fk@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (v_user_id, 9223372036854770000, 'Bad Category', 'Test', 100.00, 'GOOD', 0, 'Test');
    RAISE EXCEPTION 'FAIL: invalid category ID was accepted';
EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'PASS: Invalid category ID - rejected';
END;
$$;

-- 10. Duplicate wishlist entry: expected PASS (unique_violation).
DO $$
DECLARE
    v_user_id BIGINT;
    v_category_id BIGINT;
    v_product_id BIGINT;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Wishlist User', 'wishlist@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;
    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (v_user_id, v_category_id, 'Wishlist Product', 'Test', 100.00, 'GOOD', 0, 'Test')
    RETURNING id INTO v_product_id;
    INSERT INTO wishlists (user_id, product_id) VALUES (v_user_id, v_product_id);
    INSERT INTO wishlists (user_id, product_id) VALUES (v_user_id, v_product_id);
    RAISE EXCEPTION 'FAIL: duplicate wishlist entry was accepted';
EXCEPTION
    WHEN unique_violation THEN
        RAISE NOTICE 'PASS: Duplicate wishlist entry - rejected';
END;
$$;

-- 11. Invalid product image reference: expected PASS (foreign_key_violation).
DO $$
BEGIN
    INSERT INTO product_images (product_id, image_url, sort_order)
    VALUES (9223372036854770000, '/uploads/not-found.jpg', 0);
    RAISE EXCEPTION 'FAIL: invalid product image reference was accepted';
EXCEPTION
    WHEN foreign_key_violation THEN
        RAISE NOTICE 'PASS: Invalid product image reference - rejected';
END;
$$;

-- 12. Product deletion cascade: expected PASS.
DO $$
DECLARE
    v_user_id BIGINT;
    v_category_id BIGINT;
    v_product_id BIGINT;
    v_image_count INTEGER;
    v_wishlist_count INTEGER;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Cascade User', 'cascade@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;
    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (v_user_id, v_category_id, 'Cascade Product', 'Test', 100.00, 'GOOD', 0, 'Test')
    RETURNING id INTO v_product_id;
    INSERT INTO product_images (product_id, image_url, sort_order)
    VALUES (v_product_id, '/uploads/cascade.jpg', 0);
    INSERT INTO wishlists (user_id, product_id) VALUES (v_user_id, v_product_id);

    DELETE FROM products WHERE id = v_product_id;

    SELECT COUNT(*) INTO v_image_count
    FROM product_images WHERE product_id = v_product_id;
    SELECT COUNT(*) INTO v_wishlist_count
    FROM wishlists WHERE product_id = v_product_id;

    IF v_image_count = 0 AND v_wishlist_count = 0 THEN
        RAISE NOTICE 'PASS: Product deletion - images and wishlist records cascaded';
    ELSE
        RAISE EXCEPTION 'FAIL: product cascade did not remove all dependent records';
    END IF;
END;
$$;

-- 13. Automatic timestamp update: expected PASS.
DO $$
DECLARE
    v_user_id BIGINT;
    v_category_id BIGINT;
    v_product_id BIGINT;
    v_user_updated_at TIMESTAMPTZ;
    v_product_updated_at TIMESTAMPTZ;
BEGIN
    INSERT INTO users (name, email, password_hash, phone, location)
    VALUES ('Timestamp User', 'timestamp@example.com', 'TEST_ONLY_PASSWORD_HASH', '9999999999', 'Test Location')
    RETURNING id INTO v_user_id;

    SELECT id INTO v_category_id FROM categories WHERE name = 'Validation Category';
    INSERT INTO products (seller_id, category_id, title, description, price, condition, usage_months, location)
    VALUES (v_user_id, v_category_id, 'Timestamp Product', 'Test', 100.00, 'GOOD', 0, 'Test')
    RETURNING id INTO v_product_id;

    ALTER TABLE users DISABLE TRIGGER trg_users_updated_at;
    ALTER TABLE products DISABLE TRIGGER trg_products_updated_at;

    UPDATE users
    SET updated_at = TIMESTAMP '2000-01-01'
    WHERE id = v_user_id;

    UPDATE products
    SET updated_at = TIMESTAMP '2000-01-01'
    WHERE id = v_product_id;

    ALTER TABLE users ENABLE TRIGGER trg_users_updated_at;
    ALTER TABLE products ENABLE TRIGGER trg_products_updated_at;

    UPDATE users
    SET name = 'Timestamp User Updated'
    WHERE id = v_user_id;

    UPDATE products
    SET title = 'Timestamp Product Updated'
    WHERE id = v_product_id;

    SELECT updated_at INTO v_user_updated_at
    FROM users
    WHERE id = v_user_id;

    SELECT updated_at INTO v_product_updated_at
    FROM products
    WHERE id = v_product_id;

    IF v_user_updated_at > TIMESTAMP '2000-01-01'
       AND v_product_updated_at > TIMESTAMP '2000-01-01' THEN
        RAISE NOTICE 'PASS: Automatic timestamp update - users and products triggers ran';
    ELSE
        RAISE EXCEPTION 'FAIL: automatic timestamp update did not run';
    END IF;
END;
$$;

ROLLBACK;
