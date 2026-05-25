// إنشاء الخريطة
const map = L.map('map').setView([33.2232, 43.6793], 6);

// إضافة خريطة العراق
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

// مدن عراقية
const cities = [
  {
    name: "بغداد",
    coords: [33.3152, 44.3661]
  },
  {
    name: "البصرة",
    coords: [30.5085, 47.7804]
  },
  {
    name: "الموصل",
    coords: [36.3456, 43.1575]
  },
  {
    name: "النجف",
    coords: [31.9985, 44.3267]
  }
];

// إضافة الماركرات
cities.forEach(city => {
  L.marker(city.coords)
    .addTo(map)
    .bindPopup(city.name);
});