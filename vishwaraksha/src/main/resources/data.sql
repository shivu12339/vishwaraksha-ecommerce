-- Insert sample products
INSERT INTO products (name, description, price, original_price, weight, category, image, in_stock, rating, reviews, ingredients, created_at, updated_at)
VALUES
('Herbal mix shikakai powder', 'Herbal shikakai powder is mixture of natural 8 ingredients shikakai, reeta, methi, hibiscus, rose, vattiver, lemon peel, and Arappu', 170.00, 200.00, 450, 'Hair Nutrition', '/images/products/shikakai-powder.jpg', true, 4.5, 150, 'Shikakai, Reetha, Methi, Hibiscus, Rose, Vattiver, Lemon Peel, Arappu', NOW(), NOW()),

('Herbal shikakai paste', 'herbal shikakai paste is mixture of natural 6 ingredients', 89.00, 110.00, 400, 'Hair Nutrition', '/images/products/shikakai-paste.jpg', true, 4.7, 200, 'Shikakai, Reetha, Amla, Hibiscus, Methi, Bhringraj', NOW(), NOW()),

('vanilla lip balm', 'It''s made up of pure butter, oils and ghee', 79.00, 99.00, 5, 'Lip Balm', '/images/products/lip-balm.jpg', true, 4.3, 85, 'Pure Butter, Natural Oils, Ghee, Vanilla Extract', NOW(), NOW()),

('Herbal hair pack powder', 'herbal hair pack is made up of 18 herbal ingredients', 89.00, 120.00, 100, 'Fash Wash', '/images/products/hair-pack.jpg', true, 4.6, 120, '18 Natural Herbal Ingredients', NOW(), NOW());

-- Insert sample user
INSERT INTO users (name, phone, email, address, city, pin_code, created_at, updated_at)
VALUES ('Test User', '9999999999', 'test@vishwaraksha.com', 'Test Address', 'Tumkur', '572175', NOW(), NOW());

