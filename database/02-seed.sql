-- ReMart category seed data
-- Safe to run more than once.

BEGIN;

INSERT INTO categories (name) VALUES
    ('Electronics'),
    ('Books'),
    ('Fashion'),
    ('Footwear'),
    ('Furniture'),
    ('Vehicles'),
    ('Sports'),
    ('College Essentials'),
    ('Home Appliances'),
    ('Others')
ON CONFLICT (name) DO NOTHING;

COMMIT;
