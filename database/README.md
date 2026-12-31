# ReMart PostgreSQL Database

## Overview

This folder contains the complete PostgreSQL database setup for ReMart. The database is PostgreSQL 16 and has exactly five application tables:

1. `users`
2. `categories`
3. `products`
4. `product_images`
5. `wishlists`

The schema is shared by the Spring Boot backend and uses Hibernate/JPA-compatible names and data types.

## Files

- `00-local-setup.sql` - creates or updates `remart_user` and creates `remart_db`
- `01-schema.sql` - creates tables, constraints, trigger, and indexes
- `02-seed.sql` - inserts the ten fixed categories
- `03-test-queries.sql` - common read and reporting queries
- `04-crud-queries.sql` - transactional CRUD examples
- `05-validation-tests.sql` - constraint and cascade tests
- `ER-Diagram.md` - Mermaid entity relationship diagram

## PostgreSQL and pgAdmin setup

1. Install PostgreSQL 16 and pgAdmin 4.
2. Open pgAdmin 4 and connect to your local PostgreSQL server.
3. Enter the password for the PostgreSQL administrator account when pgAdmin asks.

## Create the role and database

### Option A: psql

1. Open a terminal.
2. Connect to the maintenance database:

   ```bash
   psql -U postgres -d postgres
   ```

3. Run the setup script:

   ```sql
   \i database/00-local-setup.sql
   ```

4. Enter the local password when prompted. The password is not stored in the repository.

### Option B: pgAdmin

1. Right-click **Login/Group Roles** and choose **Create > Login/Group Role**.
2. Set the name to `remart_user`.
3. Open the **Privileges** tab and enable login.
4. Open the **Definition** tab and enter a local password.
5. Save the role.
6. Right-click **Databases** and choose **Create > Database**.
7. Set database name to `remart_db`.
8. Set owner to `remart_user`.
9. Save the database.
10. Right-click `remart_db` and choose **Query Tool**.
11. In Query Tool, run:

   ```sql
   GRANT USAGE, CREATE ON SCHEMA public TO remart_user;
   GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO remart_user;
   GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO remart_user;
   ALTER DEFAULT PRIVILEGES IN SCHEMA public
   GRANT ALL PRIVILEGES ON TABLES TO remart_user;
   ALTER DEFAULT PRIVILEGES IN SCHEMA public
   GRANT ALL PRIVILEGES ON SEQUENCES TO remart_user;
   ```

## SQL execution order

Always connect to `remart_db` before running the schema, seed, and test files.

1. `00-local-setup.sql`
2. `01-schema.sql`
3. `02-seed.sql`
4. `03-test-queries.sql` for read reports
5. `04-crud-queries.sql` for CRUD demonstrations
6. `05-validation-tests.sql` for constraints and cascades

The scripts use `IF NOT EXISTS` where appropriate and seed categories with `ON CONFLICT DO NOTHING`.

## Executing each file in pgAdmin 4

Open **remart_db**, open **Tools > Query Tool**, and execute files in this order:

1. **00-local-setup.sql**
   - This file contains psql meta-commands such as `\prompt`, `\connect`, and `\gexec`.
   - Do not open it directly in pgAdmin's Query Tool.
   - Complete role and database creation using the pgAdmin role/database steps above, or run this file through `psql` in `postgres` mode.

2. **01-schema.sql**
   - Click **Open File**, select `01-schema.sql`, review it, and press **Execute/Run**.
   - Confirm `Success` without any error.
   - Do not run this file against `postgres`; it must run against `remart_db`.

3. **02-seed.sql**
   - Open and execute once, or again to verify repeat-safe category seeding.
   - Verify with:

     ```sql
     SELECT id, name FROM categories ORDER BY id;
     ```

4. **03-test-queries.sql**
   - Open and execute. In pgAdmin, multiple result grids may be returned.
   - Replace fixed example IDs and search values with real application values when needed.

5. **04-crud-queries.sql**
   - Open and execute. The script begins with `BEGIN` and ends with `ROLLBACK`.
   - Check the Data Output and Messages tabs.
   - No example user, category, product, image, or wishlist record should remain after success.

6. **05-validation-tests.sql**
   - Open and execute. Read the Notices/Messages tab for the `PASS` messages.
   - The script ends with `ROLLBACK`, so test records do not remain.

## Table descriptions

### users

Stores registered application users. Passwords must already be BCrypt hashes supplied by the Spring Boot backend. Email is unique and must be lowercase.

### categories

Stores product categories. Category names are unique.

### products

Stores marketplace listings. A product belongs to one seller and one category. Its condition and status are constrained to database string values.

### product_images

Stores up to five image positions for a product. `sort_order` ranges from `0` to `4`, and the combination of product and sort order is unique.

### wishlists

Stores each user's saved products. `(user_id, product_id)` is unique.

## Relationships

- `users` to `products`: one-to-many through `products.seller_id`
- `categories` to `products`: one-to-many through `products.category_id`
- `products` to `product_images`: one-to-many
- `users` to `wishlists`: one-to-many
- `products` to `wishlists`: one-to-many
- `users` and `products`: many-to-many through `wishlists`

## Constraints and delete behavior

- User deletion is restricted if products reference the user.
- Deleting a user cascades to the user's wishlist entries.
- Category deletion is restricted if products reference the category.
- Deleting a product cascades to its images and wishlist entries.
- Product price must be greater than zero.
- Usage months must not be negative.
- Condition must be `LIKE_NEW`, `GOOD`, `FAIR`, or `POOR`.
- Status must be `AVAILABLE` or `SOLD`.

## Automatic timestamps

The `update_updated_at_column()` trigger updates `updated_at` before every update on `users` and `products`. PostgreSQL sets the value to `CURRENT_TIMESTAMP`.

## Index explanations

- `idx_products_seller_id`: speeds up seller listing queries.
- `idx_products_category_id`: speeds up category filtering.
- `idx_products_status_created_at`: speeds up status filtering and newest-first sorting.
- `idx_products_price`: speeds up price sorting and range filters.
- `idx_products_location`: speeds up location filtering.
- `idx_wishlists_product_id`: speeds up counting and joining wishlist records by product.
- `uq_product_images_product_sort`: unique index also provides efficient product-image lookup by sort order.

## Database-to-Java mappings

| PostgreSQL | Java |
|---|---|
| `BIGINT` | `Long` |
| `VARCHAR(n)` | `String` |
| `TEXT` | `String` |
| `INTEGER` | `Integer` |
| `NUMERIC(12,2)` | `java.math.BigDecimal` |
| `TIMESTAMPTZ` | `java.time.Instant` |

Hibernate should map identity IDs with `GenerationType.IDENTITY`.

## Testing

In the `remart_db` Query Tool, run `03-test-queries.sql` to inspect data and reports.

Run `04-crud-queries.sql` to test CRUD operations. It ends with `ROLLBACK`, so example changes are not saved.

Run `05-validation-tests.sql` to test constraints, foreign keys, cascades, and timestamps. The script outputs `PASS` notices for expected failures and uses `ROLLBACK` for a clean test database.

### Expected validation results

| Test | Expected database behavior | Expected pgAdmin result |
|---|---|---|
| Duplicate email | `unique_violation` | `PASS: Duplicate email - rejected by unique constraint` |
| Duplicate category | `unique_violation` | `PASS: Duplicate category - rejected by unique constraint` |
| Negative product price | `check_violation` | `PASS: Negative product price - rejected` |
| Zero product price | `check_violation` | `PASS: Zero product price - rejected` |
| Negative usage months | `check_violation` | `PASS: Negative usage months - rejected` |
| Invalid condition | `check_violation` | `PASS: Invalid product condition - rejected` |
| Invalid status | `check_violation` | `PASS: Invalid product status - rejected` |
| Invalid seller ID | `foreign_key_violation` | `PASS: Invalid seller ID - rejected` |
| Invalid category ID | `foreign_key_violation` | `PASS: Invalid category ID - rejected` |
| Duplicate wishlist entry | `unique_violation` | `PASS: Duplicate wishlist entry - rejected` |
| Invalid image product reference | `foreign_key_violation` | `PASS: Invalid product image reference - rejected` |
| Product deletion cascade | Images and wishlist rows are deleted | `PASS: Product deletion - images and wishlist records cascaded` |
| Automatic timestamps | Both `users.updated_at` and `products.updated_at` move beyond the test year | `PASS: Automatic timestamp update - users and products triggers ran` |

These entries are static expected outcomes. They are not proof that PostgreSQL executed the scripts successfully.

Verify basic setup:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE';

SELECT * FROM categories ORDER BY id;
```

## Static SQL review status

This deliverable has been reviewed statically for PostgreSQL 16-compatible syntax, table relationships, constraints, indexes, trigger structure, and script flow.

No SQL execution or database test has been claimed or performed in this environment because `psql` is not installed and no live PostgreSQL server was available through the tools. The only valid verification method is to execute the scripts in pgAdmin 4 or a PostgreSQL 16 server and confirm the result tables and Notices described above.

### Backend compatibility note

The database contract names the wishlist table `wishlists`. The current Java entity at [Wishlist.java](/C:/Users/asus/Downloads/remart/remart/backend/src/main/java/com/remart/entity/Wishlist.java) declares `@Table(name = "wishlist")` in the existing backend. That is a backend implementation mismatch and must be corrected in the backend responsibility area before Hibernate `ddl-auto=validate` can pass. This database deliverable intentionally does not rename or create an additional `wishlist` table.

## Database backup

Using pgAdmin:

1. Right-click `remart_db`.
2. Choose **Backup**.
3. Select plain or custom format.
4. Choose a safe local file name.
5. Start the backup and wait for success.

Using psql:

```bash
pg_dump -U remart_user -h localhost -d remart_db -F c -f remart_db.backup
```

## Database restore

Using pgAdmin:

1. Create or select an empty target database.
2. Right-click the target database and choose **Restore**.
3. Select the backup file.
4. Start the restore and check the output for errors.

Using psql:

```bash
pg_restore -U remart_user -h localhost -d remart_db --clean --if-exists remart_db.backup
```

## Common PostgreSQL errors

| Error | Common cause | Solution |
|---|---|---|
| `database "remart_db" does not exist` | Setup was not completed or wrong database is selected | Create the database and reconnect |
| `password authentication failed` | Wrong application password | Reset `remart_user` password and update the backend environment |
| `role "remart_user" does not exist` | Setup role step was skipped | Run role creation first |
| `permission denied for schema public` | Schema privileges are missing | Grant the public schema privileges listed above |
| `relation does not exist` | Schema script was not run or wrong database | Connect to `remart_db` and run `01-schema.sql` |
| `duplicate key value violates unique constraint` | Email, category, image position, or wishlist is duplicated | Use a different value or update existing data |
| `violates foreign key constraint` | Referenced user, category, or product does not exist | Fetch the existing ID instead of assuming it |
| `violates check constraint` | Price, usage, condition, status, or image order is invalid | Correct the value according to the contract |
| `violates foreign key ... on table "products"` | User or category is in use and cannot be deleted | Delete or reassign dependent products first |
