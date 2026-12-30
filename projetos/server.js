const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const FILE_PATH = path.join(__dirname, 'cinewave.html');

// Função auxiliar para baixar dados de uma URL (como a lista M3U do IPTV-org)
function fetchText(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', err => reject(err));
  });
}

// Parser simples de M3U para extrair canais do Brasil
async function getIPTVChannels() {
  return [
    {
      id: 5001,
      title: "Rádio Lofi Hip Hop 24/7",
      type: "Canal",
      genre: "Ao Vivo",
      rating: "9.9",
      year: "24h",
      duration: "Ao Vivo",
      poster: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
      banner: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80",
      desc: "Transmissão contínua de músicas relaxantes e batidas lofi 24 horas por dia.",
      streamUrl: "https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1",
      isChannel: true,
      isSeries: false,
      trailer: "https://www.youtube.com"
    },
    {
      id: 5002,
      title: "Câmera ao Vivo da Terra - ISS NASA",
      type: "Canal",
      genre: "Ao Vivo",
      rating: "9.8",
      year: "24h",
      duration: "Ao Vivo",
      poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
      banner: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1400&q=80",
      desc: "Visão espetacular da Terra ao vivo diretamente da Estação Espacial Internacional.",
      streamUrl: "https://www.youtube.com/embed/21X5lGlDOfg?autoplay=1",
      isChannel: true,
      isSeries: false,
      trailer: "https://www.youtube.com"
    },
    {
      id: 5003,
      title: "Natureza & Paisagens Relaxantes 4K",
      type: "Canal",
      genre: "Ao Vivo",
      rating: "9.7",
      year: "24h",
      duration: "Ao Vivo",
      poster: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
      banner: "https://images.unsplash.com/photo-1426604966848-d7adac902bff?auto=format&fit=crop&w=1400&q=80",
      desc: "Paisagens naturais incríveis em alta definição com sons relaxantes da natureza.",
      streamUrl: "https://www.youtube.com/embed/5qap5aO4i9A?autoplay=1",
      isChannel: true,
      isSeries: false,
      trailer: "https://www.youtube.com"
    }
  ];
}

const server = http.createServer(async (req, res) => {
  if (req.url === '/channels.json') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    const dynamicChannels = await getIPTVChannels();
    res.end(JSON.stringify(dynamicChannels));
    return;
  }

  fs.readFile(FILE_PATH, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Erro ao carregar o CineWave.');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`CineWave com IPTV rodando em: http://localhost:${PORT}`);
});
