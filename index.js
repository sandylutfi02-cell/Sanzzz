const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
    console.log('Scan QR ini pake WA cadangan lu');
});

client.on('ready', () => {
    console.log('Bot udah online bang!');
});

client.on('message', async msg => {
    const text = msg.body.toLowerCase();

    if (text === 'p' || text === 'menu' || text === 'halo') {
        msg.reply(`Halo bang 👋
Selamat datang di store gue

Ketik angkanya aja:
*1.* List harga
*2.* Cara order
*3.* Hubungi admin`);
    }

    if (text === '1') {
        msg.reply(`*LIST HARGA*
- Produk A : Rp10.000
- Produk B : Rp20.000
- Produk C : Rp30.000`);
    }

    if (text === '2') {
        msg.reply(`*CARA ORDER*
1. Pilih produk
2. Transfer ke DANA 08xx
3. Kirim bukti ke admin`);
    }

    if (text === '3') {
        msg.reply(`Hubungi admin di sini ya bang: wa.me/628xxxxxxxxxx`);
    }
});

client.initialize();
