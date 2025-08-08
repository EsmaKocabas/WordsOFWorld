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

