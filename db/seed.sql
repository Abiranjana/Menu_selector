-- MealMind Seed Data
-- All categories and meals with fully expanded variants
-- Wrapped in transaction for atomic seeding

SET NAMES utf8mb4;

START TRANSACTION;

-- ============================================================
-- CATEGORIES (8 total)
-- ============================================================
INSERT IGNORE INTO `categories` (`name`, `meal_type`, `veg_type`) VALUES
  ('Classic Tiffin', 'BREAKFAST', 'VEG'),
  ('Healthy Meals',  'BREAKFAST', 'VEG'),
  ('Sides',            'ANY',       'VEG'),
  ('Kolumbu',          'LUNCH',     'VEG'),
  ('Variety Rice',     'LUNCH',     'VEG'),
  ('Vegetables',       'LUNCH',     'VEG'),
  ('Non-Veg Tiffin',   'BREAKFAST', 'NON_VEG'),
  ('Non-Veg Lunch',    'LUNCH',     'NON_VEG');

-- ============================================================
-- Grab category IDs into variables
-- ============================================================
SET @cat_classic    = (SELECT `id` FROM `categories` WHERE `name` = 'Classic Tiffin');
SET @cat_healthy    = (SELECT `id` FROM `categories` WHERE `name` = 'Healthy Meals');
SET @cat_sides      = (SELECT `id` FROM `categories` WHERE `name` = 'Sides');
SET @cat_kolumbu    = (SELECT `id` FROM `categories` WHERE `name` = 'Kolumbu');
SET @cat_variety    = (SELECT `id` FROM `categories` WHERE `name` = 'Variety Rice');
SET @cat_vegetables = (SELECT `id` FROM `categories` WHERE `name` = 'Vegetables');
SET @cat_nvtiffin   = (SELECT `id` FROM `categories` WHERE `name` = 'Non-Veg Tiffin');
SET @cat_nvlunch    = (SELECT `id` FROM `categories` WHERE `name` = 'Non-Veg Lunch');

-- ============================================================
-- CLASSIC BREAKFAST
-- category: Classic Tiffin, is_veg=1, is_side=0
-- Egg items: has_egg=1, is_egg_based=1
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
-- Idly variants
('Idly',              @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Rava Idly',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Carrot Idly',       @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Podi Idly',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Chilly Idly',       @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Ragi Idly',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Dosa variants
('Dosa',              @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Masal Dosa',        @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Rava Dosa',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Godhumai Dosa',     @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Podi Dosa',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Onion Dosa',        @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Veg Dosa',          @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Pesarattu Dosa',    @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Paneer Dosa',       @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Mushroom Dosa',     @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Pongal
('Pongal',            @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Aappam
('Aappam',            @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Poori variants
('Poori',             @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Beetroot Poori',    @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Carrot Poori',      @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Adai
('Adai',              @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Chapati variants
('Chapati',           @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Masala Chapati',    @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Stuffed Chapati',   @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Keerai Chapati',    @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Beetroot Chapati',  @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Naan, Phulka
('Naan',              @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Phulka',            @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Sandwich variants
('Sandwich',          @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Stuffed Sandwich',  @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Bread Butter Jam',  @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Idiyappam variants
('Idiyappam + Thengaipaal',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Idiyappam + Sodhi',               @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Idiyappam + Tomato Kurma',        @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Idiyappam + Potato Kurma',        @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Idiyappam + Egg Kurma',           @cat_classic, 1, 1, 0, 0, NULL, 1, 0),
-- Upma variants
('Rava Upma',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Bread Upma',        @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Idly Upma',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Arisi Upma',        @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Kichadi variants
('Rava Kichadi',      @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Semiya Kichadi',    @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Paniyaram
('Paniyaram',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Noodles variants
('Veg Noodles',       @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Egg Noodles',       @cat_classic, 1, 1, 1, 0, NULL, 1, 0),
-- Puttu
('Puttu',             @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Others
('Paal Aval',         @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Koozh',             @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
('Poha',              @cat_classic, 1, 0, 0, 0, NULL, 1, 0),
-- Egg items (Classic Tiffin)
('Boiled Egg',        @cat_classic, 1, 1, 1, 0, NULL, 1, 0),
('Omelette',          @cat_classic, 1, 1, 1, 0, NULL, 1, 0),
('Scrambled Egg',     @cat_classic, 1, 1, 1, 0, NULL, 1, 0),
('Egg & Bread',       @cat_classic, 1, 1, 1, 0, NULL, 1, 0);

-- ============================================================
-- HEALTHY BREAKFAST
-- category: Healthy Breakfast, is_veg=1, is_side=0
-- Egg items: has_egg=1, is_egg_based=1
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
('Smoothie',          @cat_healthy, 1, 0, 0, 0, NULL, 1, 0),
('Aval',              @cat_healthy, 1, 0, 0, 0, NULL, 1, 0),
('Fruit Salad',       @cat_healthy, 1, 0, 0, 0, NULL, 1, 0),
('Vegetable Salad',   @cat_healthy, 1, 0, 0, 0, NULL, 1, 0),
('Healthy Puttu',     @cat_healthy, 1, 0, 0, 0, NULL, 1, 0),
('Bread and Egg',     @cat_healthy, 1, 1, 1, 0, NULL, 1, 0),
-- Egg items (Healthy Breakfast)
('Healthy Boiled Egg',    @cat_healthy, 1, 1, 1, 0, NULL, 1, 0),
('Healthy Omelette',      @cat_healthy, 1, 1, 1, 0, NULL, 1, 0),
('Healthy Scrambled Egg', @cat_healthy, 1, 1, 1, 0, NULL, 1, 0),
('Healthy Egg & Bread',   @cat_healthy, 1, 1, 1, 0, NULL, 1, 0);

-- ============================================================
-- SIDES — CHUTNEY
-- category: Sides, is_veg=1, is_side=1, side_type='CHUTNEY'
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
('Kadalai Chutney',                    @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Coconut Chutney',                    @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Tomato Chutney',                     @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Kaara Chutney',                      @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Vengaya Thakkali Chutney',           @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Kothamalli Chutney',                 @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Peerkangai Chutney',                 @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Pudina Chutney',                     @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Tour Chutney',                       @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Virudhunagar Style Kaara Chutney',   @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Manga Chutney',                      @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Vengayam Chutney',                   @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Carrot Chutney',                     @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0),
('Badam Chutney',                      @cat_sides, 1, 0, 0, 1, 'CHUTNEY', 1, 0);

-- ============================================================
-- SIDES — GRAVIES
-- category: Sides, is_veg=1, is_side=1, side_type='GRAVY'
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
('Podi',                       @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
('Coconut Thuvaiyal',          @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
('Tomato Thokku',              @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
('Veg Kuruma',                 @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
-- Paneer Masala variants
('Paneer Butter Masala',       @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
('Paneer Tikka Masala',        @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
('Paneer Chettinad Masala',    @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
('Mushroom Masala',            @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
('Channa Masala',              @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0),
('Potato Masala',              @cat_sides, 1, 0, 0, 1, 'GRAVY', 1, 0);

-- ============================================================
-- KOLUMBU (Lunch)
-- category: Kolumbu, is_veg=1, is_side=0
-- Egg Kolambu: has_egg=1 (still veg category)
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
('Kaara Kuzhambu',         @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Sambar',                 @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Mocha Kolambu',          @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Poondu Kolambu',         @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Paruppu',                @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Paruppu Podi',           @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Keerai',                 @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Egg Kolambu',            @cat_kolumbu, 1, 1, 0, 0, NULL, 1, 0),
('Vatha Kolumbu',          @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Kaara Mani Kolambu',     @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Thenga Paal Kozhambu',   @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0),
('Puli Kozhambu',          @cat_kolumbu, 1, 0, 0, 0, NULL, 1, 0);

-- ============================================================
-- VARIETY RICE (Lunch)
-- category: Variety Rice, is_veg=1, is_side=0
-- Egg Biriyani: has_egg=1
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
('Sambar Saadham',         @cat_variety, 1, 0, 0, 0, NULL, 1, 0),
('Thayir Saadham',         @cat_variety, 1, 0, 0, 0, NULL, 1, 0),
('Mushroom Biriyani',      @cat_variety, 1, 0, 0, 0, NULL, 1, 0),
('Egg Biriyani',           @cat_variety, 1, 1, 0, 0, NULL, 1, 0),
('Veg Biriyani',           @cat_variety, 1, 0, 0, 0, NULL, 1, 0),
('Lemon Rice',             @cat_variety, 1, 0, 0, 0, NULL, 1, 0),
('Puli Saadham',           @cat_variety, 1, 0, 0, 0, NULL, 1, 0),
('Karuveppilai Rice',      @cat_variety, 1, 0, 0, 0, NULL, 1, 0),
('Tomato Saadham',         @cat_variety, 1, 0, 0, 0, NULL, 1, 0),
('Veg Pulav',              @cat_variety, 1, 0, 0, 0, NULL, 1, 0);

-- ============================================================
-- VEGETABLES (Lunch sides)
-- category: Vegetables, is_veg=1, is_side=1
-- Egg items: has_egg=1, is_egg_based=1
-- All items are side dishes
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
-- Carrot variants
('Carrot Poriyal Diced',           @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Carrot Poriyal Thin',            @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Carrot Beans Combo',             @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Potato variants
('Potato Varuval',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Potato Poriyal',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Potato Cauliflower Combo',       @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Beans variants
('Beans Poriyal',                  @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Beans Carrot Combo',             @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Brinjal variants
('Brinjal Varuval',                @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Brinjal Poriyal',                @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Brinjal Kootu',                  @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Brinjal Masala',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Brinjal Potato Combo',           @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Cabbage variants
('Cabbage Carrot Combo',           @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Cabbage Kootu',                  @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Chow chow
('Chow Chow Poriyal',             @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Podalangai variants
('Podalangai Poriyal',             @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Podalangai Kootu',               @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Ladies finger variants
('Ladies Finger Fry',              @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Ladies Finger Roast',            @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Ladies Finger Poriyal',          @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Beetroot
('Beetroot Poriyal',               @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Kovakkai variants
('Kovakkai',                       @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Kovakkai Fry',                   @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Peerkangai variants
('Peerkangai Kootu',               @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Peerkangai Poriyal',             @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Cauliflower variants
('Cauliflower 65',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Cauliflower Poriyal',            @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Senai
('Senai Kootu',                    @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Seppankizhangu variants
('Seppankizhangu Varuval',         @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Seppankizhangu Roast',           @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Drumstick
('Drumstick Poriyal',              @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Keerai variants
('Keerai Masiyal',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Keerai Kootu',                   @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Keerai Poriyal',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Paavakkai
('Paavakkai Varuval',              @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Others
('Soya Chunk',                     @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Avarakkai Poriyal',              @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Kaaramani Kootu',                @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Broccoli
('Broccoli Fry',                   @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Paneer dishes
('Paneer Poriyal',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Mushroom dishes
('Mushroom Poriyal',               @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Vazhaikkai variants
('Vazhaikkai Varuval',             @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Vazhaikkai Fry',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Pumpkin
('Pumpkin Kootu',                  @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Kothavarangai
('Kothavarangai Poriyal',          @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Sorakkai
('Sorakkai Kootu',                 @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Muttaikose
('Muttaikose Poriyal',             @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Peas variants
('Peas Masala',                    @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
('Peas Poriyal',                   @cat_vegetables, 1, 0, 0, 1, NULL, 1, 0),
-- Egg items (Vegetables section)
('Veg Boiled Egg',                 @cat_vegetables, 1, 1, 1, 1, NULL, 1, 0),
('Veg Omelette',                   @cat_vegetables, 1, 1, 1, 1, NULL, 1, 0),
('Veg Scrambled Egg',              @cat_vegetables, 1, 1, 1, 1, NULL, 1, 0);

-- ============================================================
-- NON-VEG TIFFIN (Breakfast)
-- category: Non-Veg Tiffin, is_veg=0, is_side=0
-- Compound dishes split into separate rows
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
-- Chicken Kolambu combinations
('Chicken Kolambu + Idli',         @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
('Chicken Kolambu + Chapati',      @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
('Chicken Kolambu + Poori',        @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
('Chicken Kolambu + Dosa',         @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
-- Mutton Kolambu combinations
('Mutton Kolambu + Idli',          @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
('Mutton Kolambu + Chapati',       @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
('Mutton Kolambu + Poori',         @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
('Mutton Kolambu + Dosa',          @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
-- Aatukaal Paaya combinations
('Aatukaal Paaya + Idli',          @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
('Aatukaal Paaya + Aappam',        @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0),
('Aatukaal Paaya + Idiyappam',     @cat_nvtiffin, 0, 0, 0, 0, NULL, 1, 0);

-- ============================================================
-- NON-VEG LUNCH
-- category: Non-Veg Lunch, is_veg=0, is_side=0
-- ============================================================
INSERT IGNORE INTO `meals` (`name`, `category_id`, `is_veg`, `has_egg`, `is_egg_based`, `is_side`, `side_type`, `is_active`, `is_custom`) VALUES
('Chicken Kolambu + Rice + Varuval',     @cat_nvlunch, 0, 0, 0, 0, NULL, 1, 0),
('Mutton Kolambu + Rice + Varuval',      @cat_nvlunch, 0, 0, 0, 0, NULL, 1, 0),
('Meen Kozhambu + Meen Fry',            @cat_nvlunch, 0, 0, 0, 0, NULL, 1, 0),
('Meen Kozhambu + Prawn Fry',           @cat_nvlunch, 0, 0, 0, 0, NULL, 1, 0),
('Chicken Biriyani + Chicken 65',        @cat_nvlunch, 0, 0, 0, 0, NULL, 1, 0),
('Mutton Biriyani',                      @cat_nvlunch, 0, 0, 0, 0, NULL, 1, 0),
('Prawn Biriyani',                       @cat_nvlunch, 0, 0, 0, 0, NULL, 1, 0);

COMMIT;
