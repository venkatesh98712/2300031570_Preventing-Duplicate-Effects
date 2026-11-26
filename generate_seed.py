import random

beverages = ["Water 💧", "Tea ☕", "Coffee ☕", "Milk 🥛", "Fruit Juice 🧃", "Lemonade 🍋", "Orange Juice 🍊", "Apple Juice 🍎", "Mango Juice 🥭", "Coconut Water 🥥", "Lassi", "Buttermilk", "Milkshake", "Smoothie", "Hot Chocolate 🍫", "Green Tea", "Iced Tea", "Cold Coffee", "Soft Drink 🥤", "Energy Drink ⚡"]
groceries = ["Rice", "Wheat", "Maida", "Atta", "Sugar", "Salt", "Toor Dal", "Moong Dal", "Chana Dal", "Urad Dal", "Masoor Dal", "Cooking Oil", "Ghee", "Tea Powder", "Coffee Powder", "Turmeric Powder", "Chilli Powder", "Coriander Powder", "Cumin Seeds", "Mustard Seeds", "Black Pepper", "Cardamom", "Cloves", "Cinnamon", "Poha", "Rava (Semolina)", "Vermicelli", "Besan", "Soya Chunks", "Dry Fruits"]
household = ["Soap 🧼", "Shampoo", "Toothpaste", "Toothbrush", "Detergent Powder", "Dishwashing Liquid", "Floor Cleaner", "Toilet Cleaner", "Hand Wash", "Washing Powder", "Broom 🧹", "Mop", "Bucket", "Mug", "Dustbin", "Garbage Bags", "Tissue Paper", "Toilet Paper", "Cleaning Cloth", "Sponge", "Air Freshener", "Mosquito Repellent", "Dishwashing Sponge", "Laundry Basket", "Clothes Hangers", "Water Bottle", "Food Storage Containers", "Aluminium Foil", "Plastic Wrap", "Matchbox"]

seed_file = "database/seed.sql"
with open(seed_file, "r", encoding="utf-8") as f:
    content = f.read()

# We need to find the INSERT INTO products ... ON CONFLICT (id) DO NOTHING;
# And add these before the ON CONFLICT (id) DO NOTHING;
import re
products_insert_pattern = re.compile(r"(INSERT INTO products[^;]+VALUES\n.*?)\nON CONFLICT \(id\) DO NOTHING;", re.DOTALL)
match = products_insert_pattern.search(content)

if match:
    existing_inserts = match.group(1)
    
    new_inserts = []
    prod_id = 200
    
    def add_items(items, cat_id):
        nonlocal prod_id
        for item in items:
            name = item
            desc = f"High quality {name.lower()}."
            price = round(random.uniform(20.0, 500.0), 2)
            orig_price = round(price * 1.2, 2)
            stock = random.randint(50, 500)
            unit = random.choice(['pack', 'piece', 'kg', 'liter', 'bottle'])
            rating = round(random.uniform(4.0, 5.0), 1)
            review_count = random.randint(10, 500)
            # using a generic placeholder since we can't fetch 80 images right now
            img_url = f"https://source.unsplash.com/600x600/?{name.replace(' ', ',').replace('💧','').replace('☕','')}"
            # Better to use a static fallback if source.unsplash.com is deprecated (it often redirects now)
            # Let's use a nice generic image url or placeholder
            img_url = f"https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop"
            
            is_trending = random.choice(["TRUE", "FALSE"])
            is_offer = random.choice(["TRUE", "FALSE"])
            
            new_inserts.append(f"('prod-{prod_id}', '{cat_id}', '{name.replace(chr(39), chr(39)+chr(39))}', '{desc}', {price}, {orig_price}, {stock}, '{unit}', {rating}, {review_count}, '{img_url}', {is_trending}, {is_offer})")
            prod_id += 1

    add_items(beverages, "cat-bev")
    add_items(groceries, "cat-groc")
    add_items(household, "cat-house")
    
    all_new_inserts_str = ",\n".join(new_inserts)
    
    updated_inserts = existing_inserts + ",\n" + all_new_inserts_str + "\nON CONFLICT (id) DO NOTHING;"
    
    new_content = content.replace(match.group(0), updated_inserts)
    
    with open(seed_file, "w", encoding="utf-8") as f:
        f.write(new_content)
    print("Successfully added new items to seed.sql")
else:
    print("Could not find the products insert statement.")
