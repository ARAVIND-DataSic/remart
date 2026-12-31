# ReMart Entity-Relationship Diagram

```mermaid
erDiagram
    USERS {
        bigint id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar phone
        varchar location
        timestamptz created_at
        timestamptz updated_at
    }

    CATEGORIES {
        bigint id PK
        varchar name UK
    }

    PRODUCTS {
        bigint id PK
        bigint seller_id FK
        bigint category_id FK
        varchar title
        text description
        numeric price
        varchar condition
        integer usage_months
        varchar location
        varchar status
        timestamptz created_at
        timestamptz updated_at
    }

    PRODUCT_IMAGES {
        bigint id PK
        bigint product_id FK
        varchar image_url
        integer sort_order
    }

    WISHLISTS {
        bigint id PK
        bigint user_id FK
        bigint product_id FK
        timestamptz created_at
    }

    USERS ||--o{ PRODUCTS : "sells"
    CATEGORIES ||--o{ PRODUCTS : "contains"
    PRODUCTS ||--o{ PRODUCT_IMAGES : "has"
    USERS ||--o{ WISHLISTS : "creates"
    PRODUCTS ||--o{ WISHLISTS : "is saved in"
```

## Simple explanation

- A **User** can sell many **Products**, but every product has one seller.
- A **Category** can contain many products.
- A **Product** can have up to five images because `sort_order` allows values from `0` to `4`.
- A **User** can add many products to a wishlist.
- A **Wishlist** joins a user and a product. The unique `(user_id, product_id)` constraint prevents duplicate entries.
