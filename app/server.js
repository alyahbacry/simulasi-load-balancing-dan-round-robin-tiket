const express = require('express');
const app = express();
const PORT = 3000;

// Menangkap nama layanan dan waktu tunda (delay) dari environment variable Docker
const SERVICE_NAME = process.env.SERVICE_NAME || "Payment-Gate-Unknown";
const DELAY_MS = parseInt(process.env.DELAY_MS) || 0; 

app.get('/bayar', (req, res) => {
    console.log(`[LOG] ${SERVICE_NAME} menerima permintaan transaksi...`);
    
    // Simulasi penahanan koneksi akibat proses transaksi berat
    setTimeout(() => {
        console.log(`[SUCCESS] ${SERVICE_NAME} sukses memproses pembayaran.`);
        res.send(`[PROSES SELESAI] Tiket sukses ditangani oleh: <b>${SERVICE_NAME}</b> (Delay: ${DELAY_MS}ms)<br>`);
    }, DELAY_MS);
});

app.listen(PORT, () => {
    console.log(`${SERVICE_NAME} aktif dan siap melayani transaksi di port ${PORT}`);
});