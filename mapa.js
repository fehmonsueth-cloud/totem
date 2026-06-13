// 📍 Coordenadas reais (aproximadas)
const empreendimentos = {
  campoLargo: {
    lat: -10.0735,
    lng: -41.2780
  },
  umburanas: {
    lat: -10.4459,
    lng: -41.3236
  }
};

// Limites do mapa da imagem (AJUSTE conforme a imagem usada)
const mapaLimites = {
  norte: -8.5,
  sul: -15,
  oeste: -46,
  leste: -37
};

const mapa = document.getElementById("mapa");

function posicionarMarcador(id, coords) {
  const marker = document.getElementById(id);

  const x = ((coords.lng - mapaLimites.oeste) /
           (mapaLimites.leste - mapaLimites.oeste)) * mapa.clientWidth;

  const y = ((mapaLimites.norte - coords.lat) /
           (mapaLimites.norte - mapaLimites.sul)) * mapa.clientHeight;

  marker.style.left = `${x}px`;
  marker.style.top = `${y}px`;
}

// Atualiza quando imagem carregar ou redimensionar
function atualizar() {
  posicionarMarcador("campoLargo", empreendimentos.campoLargo);
  posicionarMarcador("umburanas", empreendimentos.umburanas);
}

window.addEventListener("load", atualizar);
window.addEventListener("resize", atualizar);