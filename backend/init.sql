-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create words table
CREATE TABLE IF NOT EXISTS words (
    id SERIAL PRIMARY KEY,
    word VARCHAR(100) NOT NULL UNIQUE,
    category_id INTEGER REFERENCES categories(id),
    difficulty_level INTEGER DEFAULT 1 CHECK (difficulty_level BETWEEN 1 AND 10),
    hint TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample categories
INSERT INTO categories (name, description) VALUES
    ('Teknoloji', 'Teknoloji ve yazılım ile ilgili kelimeler'),
    ('Hayvanlar', 'Hayvanlar ve hayvanlarla ilgili kelimeler'),
    ('Ülkeler', 'Ülkeler ve ülkelerle ilgili kelimeler'),
    ('Yemek ve Tatlılar', 'Yemek ve tatlılar ile ilgili kelimeler'),
    ('Sporlar', 'Sporlar ve sporlarla ilgili kelimeler'),
    ('Film ve Dizi', 'Film ve dizi ile ilgili kelimeler')
ON CONFLICT (name) DO NOTHING;

-- Insert sample words
INSERT INTO words (word, category_id, difficulty_level, hint) VALUES
    -- Technology words
    ('REACT', 1, 4, 'JavaScript kütüphanesi'),
    ('JAVASCRIPT', 1, 6, 'Web sayfalarını interaktif yapan programlama dili'),
    ('POSTGRESQL', 1, 8, 'Açık kaynak ilişkisel veritabanı yönetim sistemi'),
    ('DOCKER', 1, 4, 'Uygulamaları konteynerlerde çalıştıran platform'),
    ('EXPRESS', 1, 5, 'Node.js için minimal web uygulama framework''ü'),
    ('NODEJS', 1, 5, 'JavaScript kodunu sunucuda çalıştıran runtime'),
    ('TYPESCRIPT', 1, 6, 'JavaScript''e tip güvenliği ekleyen dil'),
    ('MONGODB', 1, 7, 'Belge tabanlı NoSQL veritabanı sistemi'),
    ('REDIS', 1, 8, 'Hızlı bellek içi anahtar-değer veritabanı'),
    ('KUBERNETES', 1, 9, 'Konteyner orkestrasyon platformu'),
    ('MICROSERVICES', 1, 8, 'Büyük uygulamaları küçük servislere bölen mimari'),
    ('API', 1, 2, 'Uygulamalar arası iletişim arayüzü'),
    ('DATABASE', 1, 3, 'Verilerin saklandığı dijital depo'),
    ('FRONTEND', 1, 3, 'Kullanıcının gördüğü arayüz kısmı'),
    ('BACKEND', 1, 3, 'Sunucu tarafında çalışan sistem kısmı'),
    ('DEVELOPMENT', 1, 5, 'Yazılım geliştirme süreci'),
    ('PROGRAMMING', 1, 5, 'Bilgisayara talimat verme sanatı'),
    ('SOFTWARE', 1, 5, 'Bilgisayar programları ve uygulamalar'),
    ('ENGINEERING', 1, 5, 'Teknik problemleri çözme disiplini'),
    
    -- Animal words
    ('FIL', 2, 4, 'Uzun hortumlu hayvan'),
    ('ZURAFA', 2, 5, 'Dünyanın en uzun boyunlu hayvanı'),
    ('PENGUEN', 2, 5, 'Kutuplarda yaşayan, uçamayan kuş'),
    ('KANGURU', 2, 6, 'Avustralya''da yaşayan, keseli hayvan'),
    ('YUNUS', 2, 7, 'Denizde yaşar.Akıllı.'),
    ('KELEBEK', 2, 5, 'Metamorfoz geçiren böcek'),
    ('TIMSAH', 2, 9, 'Suda yaşar'),
    ('GERGEDAN', 2, 9, 'Güçlü,Boynuzlu'),
    ('SU AYGIRI', 2, 10, 'Güçlü hayvan,bataklıkta yaşar'),
    ('MAYMUN', 2, 4, 'Muz'),
    
    -- Country words
    ('TURKIYE', 3, 4, 'Üç tarafı denizlerle çevrili bir ülke'),
    ('ALMANYA', 3, 5, 'Avrupa''da, otomobil üretimi ile ünlü ülke'),
    ('JAPONYA', 3, 6, 'Teknoloji ile ünlü ülke'),
    ('BREZILYA', 3, 7, 'Samba'),
    ('AVUSTURALYA', 3, 6, 'Kanguru ve koala''nın ana vatanı'),
    ('KANADA', 3, 2, 'Atiba Hutchinson'), 
    ('MEKSIKA', 3, 5, 'Taco ve acılı yemekleri ile ünlü ülke'),
    ('ITALYA', 3, 2, 'Pizza ve makarna ile ünlü'),
    ('FRANSA', 3, 4, 'Şarap üretimi ile ünlü ülke'),
    ('ISPANYA', 3, 2, 'Flamenko dansı ile ünlü ülke'),
    ('INGILTERE', 3, 2, 'Çay içme geleneği olan, kraliyet ülkesi'),
    ('POLONYA', 3, 2, 'Orta Avrupa''da, pierogi yemeği ile ünlü ülke'),
    ('KORE', 3, 4, 'K-pop ve kimchi ile ünlü Uzak Doğu ülkesi'),
    ('KAMBUCYA', 3, 6, 'Angkor Wat tapınağı ile ünlü Güneydoğu Asya ülkesi'),

    
    -- Food words
    ('PIZZA', 4, 1, 'İtalyan mutfağında yer alan, peynirli hamur işi'),
    ('MANTI', 4, 2, 'Türk mutfağında yer alan, yoğurtlu hamur işi'),
    ('KURABIYE', 4, 2, 'Çay yanında yenilir'),
    ('KEMALPASA TATLISI', 4, 6, 'Bursa''ya özgü, şerbetli tatlı'),
    ('MAKARNA', 4, 2, 'İtalyan mutfağından, çeşitli soslarla servis edilen'),
    ('HENGEL', 4, 6, 'Hamur işi'),
    ('KOFTE', 4, 2, 'Kıyma ile yapılan, ızgara veya kızartma'),
    ('ENGINAR', 4, 4, 'Ege Bölgesi''ne özgü sebze'),
    ('HAMBURGER', 4, 3, 'Sevilen Fast Food'),
    ('SUSHI', 4, 2, 'Japon mutfağından, çiğ balık ve pirinç'),
    ('PASTA', 4, 2, 'İtalyan mutfağından, çeşitli şekillerde hamur işi'),
    ('CIKOLATA', 4, 3, 'Tatlı'),
    ('SANDVIÇ', 4, 3, 'Hazırlaması kolay'),
    ('KEK', 4, 2, 'Tatlı'),
    ('PANKEK', 4, 2, 'Kahvaltıda yenilir'),
    ('WAFFLE', 4, 2, 'Belçika''dan'),
    ('KRUVASAN', 4, 3, 'Fransız mutfağından, katmanlı hamur işi'),
    
    -- Sports words
    ('FUTBOL', 5, 2, 'Popüler bir spor'),
    ('BASKETBOL', 5, 3, 'Pota'),
    ('TENİS', 5, 2, 'Raket '),
    ('YUZME', 5, 3, 'Su sporu'),
    ('VOLEYBOL', 5, 3, 'Filenin Sultanları'),
    ('BEYZBOL', 5, 2, 'Amerikan sporu'),
    ('BUZ HOKEYİ', 5, 5, 'Buz üzerinde, sopa ile disk oyunu'),
    ('FUTSAL', 5, 2, 'Futbolun bir versiyonu'),
    ('JIMNASTIK', 5, 4, 'Akrobatik hareketler'),
    ('ATLETIZM', 5, 3, 'Koşu, atlama ve atma dalları'),

    -- Film and series words
    ('THE WITCHER', 6, 2, 'Fantastik dizi, büyücü Geralt''ın hikayesi'),
    ('SQUID GAME', 6, 3, 'Kore dizisi, hayatta kalma oyunları'),
    ('JURASSIC WORLD', 6, 8, 'Dinozorların geri döndüğü film serisi'),
    ('THE LAST OF US', 6, 3, 'Zombi'),
    ('ESREF RUYA', 6, 5, 'Türk dizisi'),
    ('THE WALKING DEAD', 6, 6, 'Zombi'),
    ('SIHIRLI ANNEM', 6, 6, 'Türk dizisi'),
    ('RECEP IVEDIK', 6, 3, 'Türk komedi film serisi')
ON CONFLICT (word) DO NOTHING;

-- Create game statistics table
CREATE TABLE IF NOT EXISTS game_stats (
    id SERIAL PRIMARY KEY,
    player_name VARCHAR(100),
    word_id INTEGER REFERENCES words(id),
    won BOOLEAN NOT NULL,
    wrong_guesses INTEGER DEFAULT 0,
    correct_guesses INTEGER DEFAULT 0,
    game_duration INTEGER, -- in seconds
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_words_category ON words(category_id);
CREATE INDEX IF NOT EXISTS idx_words_difficulty ON words(difficulty_level);
CREATE INDEX IF NOT EXISTS idx_game_stats_player ON game_stats(player_name);
CREATE INDEX IF NOT EXISTS idx_game_stats_created ON game_stats(created_at);
