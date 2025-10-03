// server.js
const express = require("express");
const app = express();
const port = 8001;

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});

const articles = [
    {
        id: 1,
        title: "Apa Itu Express JS: Pengertian, Manfaat, Contoh Syntax",
        urlimage: "https://apps.codepolitan.com/sites/learn/uploads/original/202308/Apa_Itu_Express_JS__Pengertian,_Manfaat,_Contoh_Syntax1.png",
        description: "Apa itu Express JS? Express js adalah sebuah framework web aplikasi untuk Node.js yang bersifat open-source dan minimalis. Dirilis pertama kali pada tahun 2010 oleh TJ Holowaychuk, Express JS dirancang untuk membantu pengembang membangun aplikasi web dan API dengan lebih cepat dan mudah. Framework ini memberikan sejumlah fitur yang kuat namun tetap sederhana untuk membuat aplikasi berbasis server.",
        author: "Prasatya"
    },
    {
        id: 2,
        title: "Langkah Mudah Membuat Rest API dengan Node.js dan Express",
        urlimage: "https://image.web.id/images/a4f2ae1f-e5ca-48b7-b031-34d8f931a48f.webp",
        description: "Singkatnya, Rest API adalah cara aplikasi berbicara satu sama lain melalui internet. Misalnya, ketika kamu membuka aplikasi cuaca, aplikasi itu memanggil API untuk mendapatkan data suhu, hujan, atau angin. Simpel, kan?",
        author: "M Rifki Fadilah"
    }
];

// Endpoint GET /api/test/getarticle
app.get("/api/test/getarticle", (req, res) => {
    res.json({
        status: "success",
        data: articles
    });
});