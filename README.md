# 🍀 Words of World - Kelime Oyunu

Modern React ve PostgreSQL kullanarak geliştirilmiş interaktif kelime tahmin oyunu.

## 🎮 Oyun Özellikleri

- **6 Yapraklı Yonca**: Her yanlış tahmin bir yaprak kaybettirir
- **Kategori Seçimi**: 6 farklı kategori (Teknoloji, Hayvanlar, Ülkeler, Yemek & Tatlılar, Sporlar, Film & Dizi)
- **İpucu Sistemi**: Her uygulama oturumunda 3 ipucu hakkı
- **Skor Sistemi**: Her doğru kelime 100 puan
- **Başarı Sistemi**: Günlük ve haftalık en iyi skorlar
- **Responsive Tasarım**: Mobil ve masaüstü uyumlu

## 🛠️ Teknolojiler

### Frontend
- **React 18** - Modern UI framework
- **CSS3** - Gradient, animasyonlar, responsive design
- **React Select** - Kategori seçimi için
- **LocalStorage/SessionStorage** - Skor ve ipucu yönetimi

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **PostgreSQL** - Veritabanı
- **Docker** - Containerization

### Veritabanı
- **PostgreSQL** - Kelimeler, kategoriler ve oyun verileri
- **SQL** - Veritabanı şeması ve seed data

## 🚀 Kurulum

### Gereksinimler
- Node.js (v16+)
- Docker & Docker Compose
- Git

### 1. Projeyi Klonlayın
```bash
git clone https://github.com/your-username/words-of-world.git
cd words-of-world
```

### 2. Backend Kurulumu
```bash
cd backend
npm install
```

### 3. Frontend Kurulumu
```bash
cd ../frontend
npm install
```

### 4. Veritabanı Başlatma
```bash
# PostgreSQL container'ını başlatın
docker run -d --name wordsofworld-db \
  -e POSTGRES_DB=wordsofworld \
  -e POSTGRES_USER=worduser \
  -e POSTGRES_PASSWORD=wordpass \
  -p 5432:5432 \
  postgres:15

# Veritabanını başlatın
docker exec -i wordsofworld-db psql -U worduser -d wordsofworld < backend/init.sql
```

### 5. Uygulamayı Çalıştırın

#### Backend
```bash
cd backend
npm start
```

#### Frontend
```bash
cd frontend
npm start
```

Uygulama `http://localhost:3000` adresinde çalışacaktır.

## 🎯 Oyun Kuralları

### Temel Kurallar
- Her kelime için 6 yanlış tahmin hakkı
- Türkçe karakterler için alternatifler kullanılabilir:
  - İ → I
  - Ş → S
  - Ö → O
  - Ü → U
  - Ğ → G

### İpucu Sistemi
- Her uygulama oturumunda 3 ipucu hakkı
- Her kelime için maksimum 1 ipucu kullanılabilir
- Yeni kelimeye geçerken ipucu hakkı sıfırlanır

### Skor Sistemi
- Her doğru kelime: 100 puan
- Toplam skor localStorage'da saklanır
- Günlük ve haftalık başarılar takip edilir

## 📁 Proje Yapısı

```
WordsOfWorld/
├── frontend/                 # React uygulaması
│   ├── public/
│   ├── src/
│   │   ├── App.js           # Ana uygulama bileşeni
│   │   ├── App.css          # Stil dosyası
│   │   └── index.js         # Giriş noktası
│   ├── package.json
│   └── README.md
├── backend/                  # Node.js API
│   ├── server.js            # Express server
│   ├── init.sql             # Veritabanı şeması
│   ├── package.json
│   └── README.md
├── docker-compose.yml       # Docker yapılandırması
├── .gitignore
└── README.md
```

## 🎨 Özellikler

### Görsel Tasarım
- **Mor Yonca**: Header'da dekoratif yonca
- **6 Yapraklı Yonca**: Oyun alanında ana oyun elementi
- **Gradient Arka Planlar**: Modern görünüm
- **Animasyonlar**: Yaprak kaybı ve ipucu gösterimi

### Kullanıcı Deneyimi
- **Kategori Seçimi**: Sol üstte dropdown
- **İpucu Butonu**: Yoncanın sağ üstünde
- **Harf Butonları**: Sayfanın altında
- **Skor Gösterimi**: Header'da toplam skor
- **Başarı Mesajları**: Modal pencereler

### Veritabanı
- **Kategoriler**: 6 farklı kategori
- **Kelimeler**: Her kategori için çeşitli kelimeler
- **İpuçları**: Her kelime için açıklayıcı ipuçları
- **Zorluk Seviyeleri**: 1-10 arası zorluk

## 🔧 Geliştirme

### Yeni Kelime Ekleme
`backend/init.sql` dosyasına yeni kelimeler ekleyebilirsiniz:

```sql
INSERT INTO words (word, difficulty_level, category_id, hint) 
VALUES ('YENIKELIME', 5, 1, 'Bu kelime hakkında ipucu');
```

### Yeni Kategori Ekleme
```sql
INSERT INTO categories (name) VALUES ('Yeni Kategori');
```

### Stil Değişiklikleri
`frontend/src/App.css` dosyasında CSS değişiklikleri yapabilirsiniz.

## 📱 Responsive Tasarım

- **Mobil**: 480px ve altı
- **Tablet**: 768px ve altı
- **Masaüstü**: 768px üstü

## 🐛 Sorun Giderme

### Veritabanı Bağlantı Sorunu
```bash
# PostgreSQL container'ını yeniden başlatın
docker restart wordsofworld-db
```

### Port Çakışması
```bash
# Kullanılan portları kontrol edin
netstat -ano | findstr :3000
netstat -ano | findstr :5000
netstat -ano | findstr :5432
```

### Node Modules Sorunu
```bash
# node_modules'ı silin ve yeniden yükleyin
rm -rf node_modules
npm install
```

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Commit yapın (`git commit -m 'Add some AmazingFeature'`)
4. Push yapın (`git push origin feature/AmazingFeature`)
5. Pull Request açın

## 📞 İletişim

Proje hakkında sorularınız için issue açabilirsiniz.

---

**Words of World** - Kelime öğrenmeyi eğlenceli hale getiren modern oyun! 🍀✨


