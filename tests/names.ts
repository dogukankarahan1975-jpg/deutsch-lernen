// Eigennamen, die in deutschen Texten ohne Einführung vorkommen dürfen.
export const NAMES = new Set(
  [
    'Ayşe', 'Ali', 'Mehmet', 'Fatma', 'Emre', 'Elif', 'Zeynep', 'Murat', 'Hasan', 'Leyla', 'Can', 'Deniz', 'Selin', 'Yusuf', 'Hatice', 'Ahmet',
    'Anna', 'Peter', 'Maria', 'Tom', 'Lisa', 'Paul', 'Lena', 'Max', 'Sophie', 'Jonas', 'Klaus', 'Sabine', 'Thomas', 'Julia', 'Eva', 'Ben',
    'Müller', 'Schmidt', 'Schneider', 'Fischer', 'Weber', 'Wagner', 'Becker', 'Koch', 'Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Öztürk', 'Aydın',
    'Berlin', 'Köln', 'Hamburg', 'München', 'Frankfurt', 'Stuttgart', 'Bremen', 'Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bursa', 'Dortmund',
    'Goethestraße', 'Hauptstraße', 'Bahnhofstraße', 'Schillerstraße', 'Gartenstraße', 'Lindenstraße',
  ].map((n) => n.toLowerCase()),
);
