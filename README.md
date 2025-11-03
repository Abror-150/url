Bu loyiha Node.js da yozilgan skript bo'lib, test API bilan ishlashni namoyish etadi. Skript HTTP POST/GET so'rovlari orqali xabar yuborish, webhook (ngrok orqali) bilan ikkinchi qismni olish, kod qismlarini birlashtirish va asl xabarni tiklash jarayonini bajaradi. Bu intervyu vazifasi bo'yicha HTTP-kommunikatsiya va ma'lumotlar bilan ishlash ko'nikmalarini ko'rsatadi.

Loyiha maqsadi

POST so'rov orqali JSON payload (msg va url) yuborish.
API dan birinchi qism (code part1) olish.
Webhook orqali ikkinchi qism (part2) kutish.
Qismlarni birlashtirib (konkat), GET so'rov orqali asl xabarni tiklash.
Natijalarni konsolga chiqarish (yakuniy xabar va birlashtirilgan kalit).

Texnologiyalar

Node.js (v22+ tavsiya etiladi).
Express.js (server va webhook uchun).
Axios (HTTP so'rovlar uchun).
Body-parser (JSON parslash uchun).
Ngrok (lokal webhook ni jamoatga ochish uchun).

O'rnatish va ishga tushirish

agar node.js bo'lmasa node.js o'rnating keyin axios va body-parser

ngrok o'rnating https://ngrok.com/download unda free akkaunt yaratish kerak

Text editor: VS Code.

npm init -y
npm install express axios body-parser

node index.js

faqat windowsda git bashda ngrokni ishga tushirganda url qaytarmaydi ekan shuning uchun command proptda ishga tushirish kerak

ngrok http portning raqami yoziladi masalan:ngrok http 3000

va ngrok yangi tunel ochadi va forwarding:url qaytaradi o'sha urlni webhook urlini o'zgartirib qoyasiz

Brauzerda http://localhost:3000/start mana shu silkaga o'tasiz keyin esa konsolda post yuboriladi 1-qism korinadi va 10-soniyadan keyin agar webhook ishlasa 2-qism ham keladi va natijalar ham chiqadi
