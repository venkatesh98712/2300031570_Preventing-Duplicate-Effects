-- Seed data for SafeCart Grocery Application

-- Seed Categories
INSERT INTO categories (id, name, slug, icon, description) VALUES
('cat-veg', 'Vegetables', 'vegetables', '🥦', 'Fresh organic farm-harvested vegetables'),
('cat-fruit', 'Fruits', 'fruits', '🍎', 'Fresh seasonal fruits and berries'),
('cat-dairy', 'Dairy', 'dairy', '🥛', 'Milk, butter, cheese, and farm-fresh dairy'),
('cat-bakery', 'Bakery', 'bakery', '🍞', 'Freshly baked bread, buns, and artisan pastries'),
('cat-bev', 'Beverages', 'beverages', '🥤', 'Fresh juices, tea, coffee, and cold drinks'),
('cat-groc', 'Grocery', 'grocery', '🍚', 'Staples, pulses, rice, oil, and spices'),
('cat-house', 'Household', 'household', '🧹', 'Cleaning supplies, detergents, and household items')
ON CONFLICT (id) DO NOTHING;

-- Seed Products
INSERT INTO products (id, category_id, name, description, price, original_price, stock, unit, rating, review_count, image_url, is_trending, is_offer) VALUES
('prod-fruit-1', 'cat-fruit', 'Apple', 'Fresh red apples with realistic smooth skin and natural highlights.', 120.00, 140.00, 200, 'kg', 4.8, 300, '/images/apple.png', TRUE, FALSE),
('prod-fruit-2', 'cat-fruit', 'Banana', 'Fresh ripe yellow bananas with realistic natural curves.', 60.00, 70.00, 150, 'dozen', 4.7, 450, '/images/banana.png', TRUE, TRUE),
('prod-fruit-3', 'cat-fruit', 'Mango', 'Fresh ripe Indian mangoes with realistic yellow-orange skin.', 250.00, 300.00, 100, 'kg', 4.9, 800, '/images/mango.png', TRUE, FALSE),
('prod-fruit-4', 'cat-fruit', 'Orange', 'Fresh ripe oranges with realistic textured orange peel.', 80.00, 100.00, 120, 'kg', 4.6, 250, '/images/orange.png', FALSE, TRUE),
('prod-fruit-5', 'cat-fruit', 'Grapes', 'Fresh bunches of green and purple grapes with realistic translucent skin.', 90.00, 110.00, 90, 'kg', 4.8, 190, '/images/grapes.png', TRUE, FALSE),
('prod-fruit-6', 'cat-fruit', 'Watermelon', 'Fresh whole watermelon with realistic green striped rind.', 70.00, 90.00, 50, 'piece', 4.5, 120, '/images/watermelon.jpg', FALSE, FALSE),
('prod-fruit-7', 'cat-fruit', 'Pineapple', 'Fresh ripe pineapple with realistic rough textured golden-brown skin.', 110.00, 130.00, 60, 'piece', 4.6, 210, '/images/pineapple.jpg', TRUE, FALSE),
('prod-fruit-8', 'cat-fruit', 'Papaya', 'Fresh ripe papaya with realistic orange-yellow skin.', 55.00, 70.00, 80, 'piece', 4.4, 90, '/images/papaya.jpg', FALSE, TRUE),
('prod-fruit-9', 'cat-fruit', 'Guava', 'Fresh green guavas with realistic slightly bumpy skin.', 85.00, 105.00, 110, 'kg', 4.7, 160, '/images/guava.jpg', FALSE, FALSE),
('prod-dairy-1', 'cat-dairy', 'Milk', 'A realistic transparent glass bottle filled with fresh white milk.', 60.00, 70.00, 200, 'liter', 4.9, 300, '/images/milk.png', TRUE, FALSE),
('prod-dairy-2', 'cat-dairy', 'Curd', 'Fresh thick white curd (Indian yogurt) with smooth creamy texture.', 40.00, 50.00, 150, 'pack', 4.8, 250, '/images/curd.png', TRUE, TRUE),
('prod-dairy-3', 'cat-dairy', 'Butter', 'Fresh creamy yellow butter in a realistic small block.', 120.00, 140.00, 100, 'piece', 4.7, 400, '/images/butter.png', FALSE, FALSE),
('prod-dairy-4', 'cat-dairy', 'Cheese', 'Fresh cheese slices and a small cheese block.', 150.00, 180.00, 120, 'pack', 4.6, 200, '/images/cheese.png', TRUE, FALSE),
('prod-dairy-5', 'cat-dairy', 'Paneer', 'Fresh white paneer cubes with realistic soft texture.', 90.00, 110.00, 180, 'pack', 4.9, 350, '/images/paneer.png', TRUE, TRUE),
('prod-dairy-6', 'cat-dairy', 'Ghee', 'Golden-yellow clarified butter (ghee) in a glass jar.', 400.00, 450.00, 80, 'liter', 4.9, 600, '/images/ghee.png', TRUE, FALSE),
('prod-dairy-7', 'cat-dairy', 'Cream', 'Fresh thick white dairy cream with a smooth rich texture.', 80.00, 100.00, 90, 'pack', 4.5, 120, '/images/cream.png', FALSE, TRUE),
('prod-dairy-8', 'cat-dairy', 'Buttermilk', 'Fresh white buttermilk, natural slightly creamy liquid texture.', 30.00, 40.00, 250, 'liter', 4.8, 180, '/images/buttermilk.png', TRUE, FALSE),
('prod-bakery-1', 'cat-bakery', 'Bread', 'Fresh sliced white bread loaf with realistic soft texture and golden-brown crust.', 40.00, 50.00, 100, 'pack', 4.8, 300, '/images/bread.png', TRUE, FALSE),
('prod-bakery-2', 'cat-bakery', 'Bun', 'Fresh soft bakery buns with realistic golden-brown crust and fluffy interior.', 30.00, 40.00, 150, 'pack', 4.7, 450, '/images/bun.png', TRUE, TRUE),
('prod-bakery-3', 'cat-bakery', 'Cake', 'Fresh decorated birthday cake with creamy frosting.', 500.00, 600.00, 50, 'piece', 4.9, 800, '/images/cake.png', TRUE, FALSE),
('prod-bakery-4', 'cat-bakery', 'Cookies', 'Fresh golden-brown cookies with small chocolate chips.', 120.00, 150.00, 200, 'pack', 4.6, 250, '/images/cookies.png', FALSE, TRUE),
('prod-bakery-5', 'cat-bakery', 'Biscuits', 'Fresh assorted crispy biscuits with golden-brown texture.', 80.00, 100.00, 250, 'pack', 4.8, 190, '/images/biscuits.png', TRUE, FALSE),
('prod-bakery-6', 'cat-bakery', 'Sandwich', 'Fresh vegetable sandwich with cheese and fresh ingredients.', 90.00, 120.00, 80, 'piece', 4.5, 120, '/images/sandwich.png', FALSE, FALSE),
('prod-bakery-7', 'cat-bakery', 'Pizza', 'Fresh hot vegetable pizza with melted cheese and fresh toppings.', 250.00, 300.00, 60, 'piece', 4.6, 210, '/images/pizza.png', TRUE, FALSE),
('prod-bakery-8', 'cat-bakery', 'Cupcake', 'Fresh bakery cupcake with creamy frosting and fluffy sponge.', 60.00, 80.00, 120, 'piece', 4.4, 90, '/images/cupcake.png', FALSE, TRUE),
('prod-bev-1', 'cat-bev', 'Water', 'A crystal-clear glass of fresh drinking water.', 20.00, 30.00, 500, 'bottle', 4.9, 1200, '/images/water.png', TRUE, FALSE),
('prod-bev-2', 'cat-bev', 'Tea', 'A realistic cup of freshly prepared Indian tea.', 25.00, 35.00, 300, 'cup', 4.8, 850, '/images/tea.png', TRUE, TRUE),
('prod-bev-3', 'cat-bev', 'Coffee', 'A realistic cup of freshly brewed coffee.', 50.00, 70.00, 200, 'cup', 4.7, 500, '/images/coffee.png', TRUE, FALSE),
('prod-bev-4', 'cat-bev', 'Milk', 'A transparent glass bottle filled with fresh white milk.', 40.00, 50.00, 400, 'bottle', 4.9, 600, '/images/milk_bev.png', FALSE, TRUE),
('prod-bev-5', 'cat-bev', 'Fruit Juice', 'A realistic glass of mixed fresh fruit juice.', 80.00, 100.00, 150, 'glass', 4.6, 320, '/images/fruit_juice.png', TRUE, FALSE),
('prod-bev-6', 'cat-bev', 'Lemonade', 'A realistic glass of fresh lemonade.', 40.00, 60.00, 250, 'glass', 4.8, 410, '/images/lemonade.png', FALSE, FALSE),
('prod-bev-7', 'cat-bev', 'Orange Juice', 'A realistic glass of fresh orange juice.', 70.00, 90.00, 180, 'glass', 4.7, 280, '/images/orange_juice.png', TRUE, TRUE),
('prod-bev-8', 'cat-bev', 'Apple Juice', 'A realistic glass filled with fresh apple juice.', 80.00, 100.00, 200, 'glass', 4.6, 250, '/images/apple_juice.png', FALSE, FALSE),
('prod-bev-9', 'cat-bev', 'Mango Juice', 'A realistic glass filled with thick fresh mango juice.', 90.00, 120.00, 150, 'glass', 4.9, 450, '/images/mango_juice.png', TRUE, TRUE),
('prod-bev-10', 'cat-bev', 'Coconut Water', 'A realistic transparent glass filled with fresh coconut water.', 60.00, 80.00, 300, 'glass', 4.8, 380, '/images/coconut_water.png', TRUE, FALSE),
('prod-groc-1', 'cat-groc', 'Rice', 'High-quality white rice grains.', 50.00, 60.00, 500, '1 kg', 4.9, 1200, '/images/rice.png', TRUE, FALSE),
('prod-groc-2', 'cat-groc', 'Wheat', 'Fresh whole wheat grains.', 40.00, 50.00, 300, '5 kg', 4.8, 850, '/images/wheat.png', TRUE, TRUE),
('prod-groc-3', 'cat-groc', 'Maida', 'Fine white refined wheat flour.', 45.00, 55.00, 200, '1 kg', 4.7, 500, '/images/maida.png', TRUE, FALSE),
('prod-groc-4', 'cat-groc', 'Atta', 'Fresh whole wheat flour.', 40.00, 50.00, 400, '5 kg', 4.9, 600, '/images/atta.png', FALSE, TRUE),
('prod-groc-5', 'cat-groc', 'Sugar', 'Clean white crystalline sugar grains.', 50.00, 60.00, 150, '1 kg', 4.6, 320, '/images/sugar.png', TRUE, FALSE),
('prod-groc-6', 'cat-groc', 'Salt', 'Natural fine white salt crystals.', 20.00, 30.00, 250, '1 kg', 4.8, 410, '/images/salt.png', FALSE, FALSE),
('prod-groc-7', 'cat-groc', 'Toor Dal', 'Fresh yellow toor dal split pigeon peas.', 120.00, 140.00, 180, '1 kg', 4.7, 280, '/images/toor_dal.png', TRUE, TRUE),
('prod-groc-8', 'cat-groc', 'Moong Dal', 'Fresh yellow split moong dal.', 100.00, 120.00, 200, '500 g', 4.6, 250, '/images/moong_dal.png', FALSE, FALSE),
('prod-groc-9', 'cat-groc', 'Chana Dal', 'Fresh yellow chana dal.', 90.00, 110.00, 150, '500 g', 4.9, 450, '/images/chana_dal.png', TRUE, TRUE),
('prod-groc-10', 'cat-groc', 'Urad Dal', 'Fresh white split urad dal.', 130.00, 150.00, 300, '500 g', 4.8, 380, '/images/urad_dal.png', TRUE, FALSE),
('prod-house-1', 'cat-house', 'Soap', 'A realistic premium bathing soap bar.', 40.00, 50.00, 200, '100 g', 4.8, 500, '/images/soap.png', TRUE, FALSE),
('prod-house-2', 'cat-house', 'Shampoo', 'A realistic modern shampoo bottle.', 180.00, 200.00, 150, '340 ml', 4.9, 850, '/images/shampoo.png', TRUE, TRUE),
('prod-house-3', 'cat-house', 'Toothpaste', 'A realistic toothpaste tube with generic premium packaging.', 90.00, 110.00, 300, '150 g', 4.7, 600, '/images/toothpaste.png', FALSE, FALSE),
('prod-house-4', 'cat-house', 'Toothbrush', 'A realistic modern toothbrush with detailed bristles.', 30.00, 40.00, 500, '1 piece', 4.6, 950, '/images/toothbrush.png', TRUE, FALSE),
('prod-house-5', 'cat-house', 'Detergent Powder', 'A realistic packet of laundry detergent powder.', 150.00, 180.00, 120, '1 kg', 4.8, 410, '/images/detergent_powder.png', TRUE, TRUE),
('prod-house-6', 'cat-house', 'Dishwashing Liquid', 'A realistic transparent bottle filled with bright dishwashing liquid.', 120.00, 140.00, 250, '500 ml', 4.7, 320, '/images/dishwashing_liquid.png', FALSE, FALSE),
('prod-house-7', 'cat-house', 'Floor Cleaner', 'A realistic generic floor-cleaning liquid bottle.', 160.00, 190.00, 180, '1 L', 4.6, 280, '/images/floor_cleaner.png', TRUE, FALSE),
('prod-house-8', 'cat-house', 'Toilet Cleaner', 'A realistic toilet-cleaning liquid bottle.', 140.00, 160.00, 200, '500 ml', 4.8, 350, '/images/toilet_cleaner.png', FALSE, TRUE),
('prod-house-9', 'cat-house', 'Hand Wash', 'A realistic hand-wash liquid dispenser bottle with pump.', 90.00, 110.00, 250, '250 ml', 4.9, 450, '/images/hand_wash.png', TRUE, TRUE),
('prod-veg-1', 'cat-veg', 'Tomato', 'Fresh ripe red tomatoes, naturally shaped with realistic skin texture.', 50.00, 60.00, 100, 'kg', 4.8, 150, '/images/tomato.png', TRUE, FALSE),
('prod-veg-2', 'cat-veg', 'Potato', 'Fresh brown potatoes with realistic rough skin and natural irregular shapes.', 40.00, 50.00, 150, 'kg', 4.5, 120, '/images/potato.png', TRUE, FALSE),
('prod-veg-3', 'cat-veg', 'Brinjal (Eggplant)', 'Fresh purple brinjals with glossy realistic skin and green stems.', 45.00, 55.00, 80, 'kg', 4.6, 95, '/images/brinjal.png', FALSE, FALSE),
('prod-veg-4', 'cat-veg', 'Lady''s Finger (Okra)', 'Fresh green lady''s finger/okra pods with realistic ridges.', 60.00, 70.00, 90, 'kg', 4.7, 110, '/images/ladys_finger.png', TRUE, FALSE),
('prod-veg-5', 'cat-veg', 'Onion', 'Fresh red onions with realistic papery outer skin and irregular shapes.', 35.00, 45.00, 200, 'kg', 4.9, 300, '/images/onion.png', TRUE, TRUE),
('prod-veg-6', 'cat-veg', 'Cabbage', 'Fresh green cabbage with tightly packed realistic leaves.', 30.00, 40.00, 60, 'piece', 4.4, 85, '/images/cabbage.png', FALSE, FALSE),
('prod-veg-7', 'cat-veg', 'Broccoli', 'Fresh green broccoli with realistic tightly packed florets.', 120.00, 140.00, 50, 'piece', 4.8, 130, '/images/broccoli_new.png', TRUE, FALSE),
('prod-veg-8', 'cat-veg', 'Drumstick (Moringa)', 'Fresh green drumstick pods, long slender natural shape.', 25.00, 35.00, 70, 'bunch', 4.5, 65, '/images/drumstick.png', FALSE, FALSE)
ON CONFLICT (id) DO NOTHING;

-- Seed Default Admin & Customer Accounts
INSERT INTO users (id, email, password_hash, full_name, phone, role) VALUES
('usr-admin-1', 'admin@safecart.io', '$2a$10$X8w6s1dYf4.e...hashadmin', 'SafeCart System Administrator', '+91 9876543210', 'ADMIN'),
('usr-cust-1', 'user@example.com', '$2a$10$X8w6s1dYf4.e...hashuser', 'KL University Student', '+91 9123456789', 'CUSTOMER')
ON CONFLICT (id) DO NOTHING;

-- Seed User Address
INSERT INTO addresses (id, user_id, title, recipient_name, phone, street_address, city, state, pincode, is_default) VALUES
('addr-101', 'usr-cust-1', 'Home', 'KL University Student', '+91 9123456789', 'KL University Campus Area, Green Fields, Vaddeswaram', 'Guntur', 'Andhra Pradesh', '522502', TRUE)
ON CONFLICT (id) DO NOTHING;

-- Seed Coupons
INSERT INTO coupons (id, code, discount_percent, max_discount, min_order_amount) VALUES
('coup-1', 'SAFECART30', 10.00, 50.00, 200.00),
('coup-2', 'FRESH50', 15.00, 100.00, 400.00)
ON CONFLICT (id) DO NOTHING;

-- Seed Demo Orders (for admin dashboard metrics)
INSERT INTO orders (id, order_number, user_id, address_id, status, subtotal, discount, delivery_fee, total, payment_method, idempotency_key, workflow_id) VALUES
('ord-seed-1', 'SC-10001', 'usr-cust-1', 'addr-101', 'CONFIRMED',  350.00, 10.00, 30.00, 370.00, 'UPI',  'SEED-ORDER-KEY-001', 'ecommerce-order-seed01'),
('ord-seed-2', 'SC-10002', 'usr-cust-1', 'addr-101', 'DELIVERED',  580.00, 50.00, 0.00,  530.00, 'CARD', 'SEED-ORDER-KEY-002', 'ecommerce-order-seed02'),
('ord-seed-3', 'SC-10003', 'usr-cust-1', 'addr-101', 'PROCESSING', 220.00, 0.00,  30.00, 250.00, 'UPI',  'SEED-ORDER-KEY-003', 'ecommerce-order-seed03'),
('ord-seed-4', 'SC-10004', 'usr-cust-1', 'addr-101', 'CANCELLED',  150.00, 0.00,  30.00, 180.00, 'COD',  'SEED-ORDER-KEY-004', 'ecommerce-order-seed04'),
('ord-seed-5', 'SC-10005', 'usr-cust-1', 'addr-101', 'CONFIRMED',  900.00, 100.00,0.00,  800.00, 'CARD', 'SEED-ORDER-KEY-005', 'ecommerce-order-seed05')
ON CONFLICT (id) DO NOTHING;

-- Seed Payments (linked to seeded orders)
INSERT INTO payments (id, order_id, amount, payment_method, status, idempotency_key, payment_reference) VALUES
('pay-seed-1', 'ord-seed-1', 370.00, 'UPI',  'COMPLETED', 'PAY-SEED-ORDER-KEY-001', 'REF-SEED-0001'),
('pay-seed-2', 'ord-seed-2', 530.00, 'CARD', 'COMPLETED', 'PAY-SEED-ORDER-KEY-002', 'REF-SEED-0002'),
('pay-seed-3', 'ord-seed-3', 250.00, 'UPI',  'PENDING',   'PAY-SEED-ORDER-KEY-003', 'REF-SEED-0003'),
('pay-seed-4', 'ord-seed-4', 180.00, 'COD',  'REFUNDED',  'PAY-SEED-ORDER-KEY-004', 'REF-SEED-0004'),
('pay-seed-5', 'ord-seed-5', 800.00, 'CARD', 'COMPLETED', 'PAY-SEED-ORDER-KEY-005', 'REF-SEED-0005')
ON CONFLICT (id) DO NOTHING;

-- Seed Inventory Reservations
INSERT INTO inventory_reservations (id, order_id, product_id, quantity, status) VALUES
('inv-seed-1', 'ord-seed-1', 'prod-fruit-1', 2, 'FULFILLED'),
('inv-seed-2', 'ord-seed-1', 'prod-dairy-1', 1, 'FULFILLED'),
('inv-seed-3', 'ord-seed-2', 'prod-bakery-3', 1, 'FULFILLED'),
('inv-seed-4', 'ord-seed-3', 'prod-veg-1',   3, 'RESERVED'),
('inv-seed-5', 'ord-seed-3', 'prod-veg-2',   2, 'RESERVED'),
('inv-seed-6', 'ord-seed-4', 'prod-bev-1',   5, 'RELEASED'),
('inv-seed-7', 'ord-seed-5', 'prod-groc-1',  10,'RESERVED')
ON CONFLICT (id) DO NOTHING;

-- Seed Notifications
INSERT INTO notifications (id, order_id, user_id, type, target, message, status, notification_key) VALUES
('notif-seed-1', 'ord-seed-1', 'usr-cust-1', 'ORDER_CONFIRMATION', 'user@example.com', 'Your order SC-10001 has been confirmed.',         'SENT', 'NOTIF-SEED-ORDER-KEY-001'),
('notif-seed-2', 'ord-seed-2', 'usr-cust-1', 'ORDER_DELIVERED',    'user@example.com', 'Your order SC-10002 has been delivered.',          'SENT', 'NOTIF-SEED-ORDER-KEY-002'),
('notif-seed-3', 'ord-seed-3', 'usr-cust-1', 'ORDER_CONFIRMATION', 'user@example.com', 'Your order SC-10003 is being processed.',         'SENT', 'NOTIF-SEED-ORDER-KEY-003'),
('notif-seed-4', 'ord-seed-4', 'usr-cust-1', 'ORDER_CANCELLED',    'user@example.com', 'Your order SC-10004 has been cancelled & refunded.','SENT','NOTIF-SEED-ORDER-KEY-004'),
('notif-seed-5', 'ord-seed-5', 'usr-cust-1', 'ORDER_CONFIRMATION', 'user@example.com', 'Your order SC-10005 has been confirmed.',         'SENT', 'NOTIF-SEED-ORDER-KEY-005')
ON CONFLICT (id) DO NOTHING;

-- Seed Shipments
INSERT INTO shipments (id, order_id, tracking_number, carrier, status, shipment_key, estimated_delivery) VALUES
('ship-seed-1', 'ord-seed-1', 'TRK-SEED-0001', 'SafeCart Express', 'SHIPPED',    'SHIP-SEED-ORDER-KEY-001', NOW() + INTERVAL '2 days'),
('ship-seed-2', 'ord-seed-2', 'TRK-SEED-0002', 'SafeCart Express', 'DELIVERED',  'SHIP-SEED-ORDER-KEY-002', NOW() - INTERVAL '1 day'),
('ship-seed-3', 'ord-seed-3', 'TRK-SEED-0003', 'SafeCart Express', 'PREPARING',  'SHIP-SEED-ORDER-KEY-003', NOW() + INTERVAL '3 days'),
('ship-seed-4', 'ord-seed-4', 'TRK-SEED-0004', 'SafeCart Express', 'CANCELLED',  'SHIP-SEED-ORDER-KEY-004', NULL),
('ship-seed-5', 'ord-seed-5', 'TRK-SEED-0005', 'SafeCart Express', 'PREPARING',  'SHIP-SEED-ORDER-KEY-005', NOW() + INTERVAL '3 days')
ON CONFLICT (id) DO NOTHING;

-- Seed Idempotency Records
INSERT INTO idempotency_records (idempotency_key, scope, execution_status, request_hash, response_payload) VALUES
('SEED-ORDER-KEY-001', 'ORDERS', 'COMPLETED', 'hash-001', 'SC-10001'),
('SEED-ORDER-KEY-002', 'ORDERS', 'COMPLETED', 'hash-002', 'SC-10002'),
('SEED-ORDER-KEY-003', 'ORDERS', 'COMPLETED', 'hash-003', 'SC-10003'),
('SEED-ORDER-KEY-004', 'ORDERS', 'COMPLETED', 'hash-004', 'SC-10004'),
('SEED-ORDER-KEY-005', 'ORDERS', 'COMPLETED', 'hash-005', 'SC-10005')
ON CONFLICT (idempotency_key) DO NOTHING;

-- Seed Workflow Executions
INSERT INTO workflow_executions (id, workflow_name, order_id, status, step_details, total_retries, duration_ms, error_message) VALUES
('ecommerce-order-seed01', 'order-processing', 'ord-seed-1', 'COMPLETED',
 '[{"step":"validate-order","status":"COMPLETED","duration_ms":42,"retries":0},{"step":"reserve-inventory","status":"COMPLETED","duration_ms":115,"retries":0},{"step":"process-payment","status":"COMPLETED","duration_ms":340,"retries":0},{"step":"send-notification","status":"COMPLETED","duration_ms":88,"retries":0},{"step":"create-shipment","status":"COMPLETED","duration_ms":190,"retries":0},{"step":"finalize-order","status":"COMPLETED","duration_ms":55,"retries":0}]',
 0, 830, NULL),
('ecommerce-order-seed02', 'order-processing', 'ord-seed-2', 'COMPLETED',
 '[{"step":"validate-order","status":"COMPLETED","duration_ms":38,"retries":0},{"step":"reserve-inventory","status":"COMPLETED","duration_ms":105,"retries":0},{"step":"process-payment","status":"COMPLETED","duration_ms":420,"retries":1},{"step":"send-notification","status":"COMPLETED","duration_ms":92,"retries":0},{"step":"create-shipment","status":"COMPLETED","duration_ms":175,"retries":0},{"step":"finalize-order","status":"COMPLETED","duration_ms":48,"retries":0}]',
 1, 878, NULL),
('ecommerce-order-seed03', 'order-processing', 'ord-seed-3', 'RUNNING',
 '[{"step":"validate-order","status":"COMPLETED","duration_ms":50,"retries":0},{"step":"reserve-inventory","status":"COMPLETED","duration_ms":130,"retries":0},{"step":"process-payment","status":"RUNNING","duration_ms":0,"retries":0}]',
 0, 0, NULL),
('ecommerce-order-seed04', 'order-processing', 'ord-seed-4', 'FAILED',
 '[{"step":"validate-order","status":"COMPLETED","duration_ms":45,"retries":0},{"step":"reserve-inventory","status":"COMPLETED","duration_ms":110,"retries":0},{"step":"process-payment","status":"FAILED","duration_ms":500,"retries":3,"error":"Payment gateway timeout"}]',
 3, 655, 'Payment gateway timeout after 3 retries'),
('ecommerce-order-seed05', 'order-processing', 'ord-seed-5', 'COMPLETED',
 '[{"step":"validate-order","status":"COMPLETED","duration_ms":40,"retries":0},{"step":"reserve-inventory","status":"COMPLETED","duration_ms":98,"retries":0},{"step":"process-payment","status":"COMPLETED","duration_ms":290,"retries":0},{"step":"send-notification","status":"COMPLETED","duration_ms":78,"retries":0},{"step":"create-shipment","status":"COMPLETED","duration_ms":165,"retries":0},{"step":"finalize-order","status":"COMPLETED","duration_ms":50,"retries":0}]',
 0, 721, NULL)
ON CONFLICT (id) DO NOTHING;

-- Seed Audit Logs (mix of original creations and deduplication interceptions)
INSERT INTO audit_logs (id, execution_id, idempotency_key, action_type, was_deduplicated, details) VALUES
('audit-seed-01', 'ecommerce-order-seed01', 'SEED-ORDER-KEY-001', 'ORDER_CREATED',            FALSE, '{"orderNumber":"SC-10001","total":370.00}'),
('audit-seed-02', 'ecommerce-order-seed02', 'SEED-ORDER-KEY-002', 'ORDER_CREATED',            FALSE, '{"orderNumber":"SC-10002","total":530.00}'),
('audit-seed-03', 'ecommerce-order-seed03', 'SEED-ORDER-KEY-003', 'ORDER_CREATED',            FALSE, '{"orderNumber":"SC-10003","total":250.00}'),
('audit-seed-04', 'ecommerce-order-seed04', 'SEED-ORDER-KEY-004', 'ORDER_CREATED',            FALSE, '{"orderNumber":"SC-10004","total":180.00}'),
('audit-seed-05', 'ecommerce-order-seed05', 'SEED-ORDER-KEY-005', 'ORDER_CREATED',            FALSE, '{"orderNumber":"SC-10005","total":800.00}'),
('audit-seed-06', NULL,                     'SEED-ORDER-KEY-001', 'ORDER_DEDUPLICATED_MEMORY', TRUE,  '{"source":"memory_cache","cachedOrderId":"SC-10001"}'),
('audit-seed-07', NULL,                     'SEED-ORDER-KEY-001', 'ORDER_DEDUPLICATED_DB',     TRUE,  '{"source":"database","existingOrderNumber":"SC-10001"}'),
('audit-seed-08', NULL,                     'SEED-ORDER-KEY-002', 'ORDER_DEDUPLICATED_MEMORY', TRUE,  '{"source":"memory_cache","cachedOrderId":"SC-10002"}'),
('audit-seed-09', NULL,                     'SEED-ORDER-KEY-003', 'ORDER_DEDUPLICATED_RACE',   TRUE,  '{"source":"unique_constraint","exception":"DataIntegrityViolationException"}'),
('audit-seed-10', NULL,                     'SEED-ORDER-KEY-005', 'ORDER_DEDUPLICATED_MEMORY', TRUE,  '{"source":"memory_cache","cachedOrderId":"SC-10005"}'),
('audit-seed-11', NULL,                     'SEED-ORDER-KEY-005', 'ORDER_DEDUPLICATED_DB',     TRUE,  '{"source":"database","existingOrderNumber":"SC-10005"}'),
('audit-seed-12', NULL,                     'SEED-ORDER-KEY-002', 'ORDER_DEDUPLICATED_RACE',   TRUE,  '{"source":"unique_constraint","exception":"DataIntegrityViolationException"}')
ON CONFLICT (id) DO NOTHING;

-- Seed Outbox Events
INSERT INTO outbox_events (id, aggregate_type, aggregate_id, event_type, payload, status, retry_count) VALUES
('outbox-seed-1', 'ORDER', 'ord-seed-1', 'ORDER_CREATED',   '{"orderNumber":"SC-10001","total":370.00}', 'PROCESSED', 0),
('outbox-seed-2', 'ORDER', 'ord-seed-2', 'ORDER_CREATED',   '{"orderNumber":"SC-10002","total":530.00}', 'PROCESSED', 0),
('outbox-seed-3', 'ORDER', 'ord-seed-3', 'ORDER_CREATED',   '{"orderNumber":"SC-10003","total":250.00}', 'PENDING',   0),
('outbox-seed-4', 'ORDER', 'ord-seed-4', 'ORDER_CANCELLED', '{"orderNumber":"SC-10004","total":180.00}', 'PROCESSED', 0),
('outbox-seed-5', 'ORDER', 'ord-seed-5', 'ORDER_CREATED',   '{"orderNumber":"SC-10005","total":800.00}', 'PENDING',   0)
ON CONFLICT (id) DO NOTHING;

