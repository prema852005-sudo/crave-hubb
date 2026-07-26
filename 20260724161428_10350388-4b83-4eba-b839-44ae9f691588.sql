
-- RESTAURANTS
CREATE TABLE public.restaurants (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  cuisine TEXT NOT NULL,
  rating NUMERIC(2,1) NOT NULL DEFAULT 4.5,
  delivery_time TEXT NOT NULL DEFAULT '30-40 min',
  image_url TEXT NOT NULL,
  cover_url TEXT NOT NULL,
  address TEXT NOT NULL,
  price_range TEXT NOT NULL DEFAULT '$$',
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.restaurants TO anon, authenticated;
GRANT ALL ON public.restaurants TO service_role;
ALTER TABLE public.restaurants ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Restaurants are viewable by everyone" ON public.restaurants FOR SELECT USING (true);

-- FOODS
CREATE TABLE public.foods (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  restaurant_id UUID NOT NULL REFERENCES public.restaurants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL,
  rating NUMERIC(2,1) NOT NULL DEFAULT 4.5,
  is_best_seller BOOLEAN NOT NULL DEFAULT false,
  is_veg BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.foods TO anon, authenticated;
GRANT ALL ON public.foods TO service_role;
ALTER TABLE public.foods ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Foods are viewable by everyone" ON public.foods FOR SELECT USING (true);

-- ORDERS
CREATE TABLE public.orders (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  items JSONB NOT NULL,
  subtotal NUMERIC(10,2) NOT NULL,
  delivery_fee NUMERIC(10,2) NOT NULL DEFAULT 2.99,
  total NUMERIC(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'preparing',
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  payment_method TEXT NOT NULL,
  restaurant_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own orders" ON public.orders FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users create own orders" ON public.orders FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own orders" ON public.orders FOR UPDATE TO authenticated USING (auth.uid() = user_id);

-- WISHLISTS
CREATE TABLE public.wishlists (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  food_id UUID NOT NULL REFERENCES public.foods(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, food_id)
);
GRANT SELECT, INSERT, DELETE ON public.wishlists TO authenticated;
GRANT ALL ON public.wishlists TO service_role;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own wishlist" ON public.wishlists FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- SEED RESTAURANTS
WITH r AS (
  INSERT INTO public.restaurants (name, cuisine, rating, delivery_time, image_url, cover_url, address, price_range, description) VALUES
  ('Ember & Oak', 'Steakhouse', 4.8, '35-45 min', 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80', '221 Ashland Ave, Downtown', '$$$', 'Wood-fired steaks and craft cocktails in an intimate setting.'),
  ('Saffron Street', 'Indian', 4.7, '25-35 min', 'https://images.unsplash.com/photo-1517244683847-7456b63c5969?w=800&q=80', 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1600&q=80', '48 Curry Lane, Little India', '$$', 'Modern Indian plates with old-world spice blends.'),
  ('Tokyo Lantern', 'Japanese', 4.9, '30-40 min', 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=1600&q=80', '9 Sakura Blvd', '$$$', 'Handcrafted sushi and ramen from master chefs.'),
  ('Napoli Kitchen', 'Italian', 4.6, '20-30 min', 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=800&q=80', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600&q=80', '77 Vesuvio Way', '$$', 'Neapolitan wood-fired pizza and rustic pasta.'),
  ('Green Bowl', 'Healthy', 4.5, '15-25 min', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80', 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1600&q=80', '12 Willow Park', '$', 'Cold-pressed juices, superfood bowls, plant-forward.'),
  ('Smoke & Bun', 'Burgers', 4.7, '20-30 min', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80', 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1600&q=80', '303 Grill Rd', '$$', 'Dry-aged smash burgers and hand-cut fries.')
  RETURNING id, name
)
INSERT INTO public.foods (restaurant_id, name, description, price, image_url, category, rating, is_best_seller, is_veg)
SELECT r.id, f.name, f.description, f.price, f.image_url, f.category, f.rating, f.is_best_seller, f.is_veg
FROM r
JOIN (VALUES
  -- Ember & Oak
  ('Ember & Oak', 'Wagyu Ribeye', 'Grass-fed 12oz ribeye, charred over oak', 48.00, 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80', 'Mains', 4.9, true, false),
  ('Ember & Oak', 'Truffle Fries', 'Hand-cut fries, truffle oil, parmesan', 12.00, 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=800&q=80', 'Sides', 4.7, false, true),
  ('Ember & Oak', 'Charred Broccolini', 'Chili flakes, lemon, garlic confit', 10.00, 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&q=80', 'Sides', 4.5, false, true),
  ('Ember & Oak', 'Molten Chocolate', 'Warm chocolate cake, vanilla bean ice cream', 11.00, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80', 'Desserts', 4.8, true, true),
  ('Ember & Oak', 'Old Fashioned', 'Bourbon, bitters, orange peel', 14.00, 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80', 'Drinks', 4.6, false, true),
  -- Saffron Street
  ('Saffron Street', 'Butter Chicken', 'Slow-cooked tomato cream, kasuri methi', 16.00, 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80', 'Mains', 4.9, true, false),
  ('Saffron Street', 'Paneer Tikka', 'Charred paneer, mint chutney', 14.00, 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80', 'Starters', 4.7, true, true),
  ('Saffron Street', 'Garlic Naan', 'Fresh tandoor naan brushed with garlic butter', 4.00, 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80', 'Breads', 4.8, false, true),
  ('Saffron Street', 'Biryani Royale', 'Aged basmati, saffron, lamb shank', 19.00, 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=800&q=80', 'Mains', 4.8, true, false),
  ('Saffron Street', 'Mango Kulfi', 'Slow-churned mango kulfi, pistachio', 7.00, 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=800&q=80', 'Desserts', 4.6, false, true),
  -- Tokyo Lantern
  ('Tokyo Lantern', 'Salmon Nigiri (6pc)', 'Norwegian salmon, seasoned rice', 18.00, 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80', 'Sushi', 4.9, true, false),
  ('Tokyo Lantern', 'Dragon Roll', 'Tempura shrimp, avocado, unagi glaze', 22.00, 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80', 'Sushi', 4.8, true, false),
  ('Tokyo Lantern', 'Tonkotsu Ramen', '18-hr pork broth, chashu, ajitama', 17.00, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80', 'Ramen', 4.9, true, false),
  ('Tokyo Lantern', 'Edamame', 'Steamed, sea salt', 6.00, 'https://images.unsplash.com/photo-1564758866811-4780aa2b1842?w=800&q=80', 'Starters', 4.4, false, true),
  ('Tokyo Lantern', 'Matcha Cheesecake', 'Kyoto matcha, mascarpone', 9.00, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80', 'Desserts', 4.7, false, true),
  -- Napoli Kitchen
  ('Napoli Kitchen', 'Margherita Pizza', 'San Marzano, buffalo mozzarella, basil', 15.00, 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80', 'Pizza', 4.8, true, true),
  ('Napoli Kitchen', 'Truffle Pizza', 'Fior di latte, black truffle, arugula', 22.00, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80', 'Pizza', 4.9, true, true),
  ('Napoli Kitchen', 'Carbonara', 'Guanciale, pecorino, black pepper', 17.00, 'https://images.unsplash.com/photo-1608219994488-cc269412b3e8?w=800&q=80', 'Pasta', 4.7, true, false),
  ('Napoli Kitchen', 'Tiramisu', 'Espresso soaked ladyfingers, mascarpone', 9.00, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80', 'Desserts', 4.6, false, true),
  ('Napoli Kitchen', 'Aperol Spritz', 'Aperol, prosecco, soda, orange', 11.00, 'https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=800&q=80', 'Drinks', 4.5, false, true),
  -- Green Bowl
  ('Green Bowl', 'Acai Power Bowl', 'Acai, granola, banana, berries', 12.00, 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&q=80', 'Bowls', 4.7, true, true),
  ('Green Bowl', 'Buddha Bowl', 'Quinoa, roasted veg, tahini', 13.00, 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80', 'Bowls', 4.8, true, true),
  ('Green Bowl', 'Green Detox Juice', 'Kale, spinach, apple, ginger', 8.00, 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=800&q=80', 'Drinks', 4.4, false, true),
  ('Green Bowl', 'Avocado Toast', 'Sourdough, smashed avo, chili flakes', 11.00, 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800&q=80', 'Toasts', 4.6, false, true),
  ('Green Bowl', 'Chia Pudding', 'Coconut milk, mango, passionfruit', 9.00, 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?w=800&q=80', 'Desserts', 4.5, false, true),
  -- Smoke & Bun
  ('Smoke & Bun', 'Classic Smash', 'Dry-aged beef, cheddar, house sauce', 13.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80', 'Burgers', 4.9, true, false),
  ('Smoke & Bun', 'Truffle Bacon Burger', 'Beef, bacon jam, truffle aioli', 17.00, 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80', 'Burgers', 4.8, true, false),
  ('Smoke & Bun', 'Crispy Chicken Sando', 'Buttermilk chicken, pickles, slaw', 14.00, 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800&q=80', 'Sandwiches', 4.7, false, false),
  ('Smoke & Bun', 'Loaded Fries', 'Cheddar, bacon, scallions, aioli', 9.00, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&q=80', 'Sides', 4.6, true, false),
  ('Smoke & Bun', 'Vanilla Shake', 'Slow-churned vanilla, whipped cream', 7.00, 'https://images.unsplash.com/photo-1568901839119-631418a3910d?w=800&q=80', 'Drinks', 4.5, false, true)
) AS f(restaurant_name, name, description, price, image_url, category, rating, is_best_seller, is_veg)
  ON r.name = f.restaurant_name;
