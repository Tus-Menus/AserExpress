// Enlaces del restaurante: cámbialos solo aquí.
const CONFIG = {
  whatsapp: "573002262638",
  mensajePedido: "¡Hola! Vi el menú de Aser Express y quisiera realizar un pedido",
  mensajeResena: "¡Hola! Quisiera compartir mi experiencia en Aser Express",
  instagram: "https://www.instagram.com/aser_express",
  facebook: "https://www.facebook.com/people/Aser-Expres/pfbid03ZYh6i2AWYD87giXePAouCaJDNrduhCPNDbQZkDDUC3tEywEnZa62wstWD84rKVFl/"
};
const wa = m => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(m)}`;
const enlaces = { pedido: wa(CONFIG.mensajePedido), resena: wa(CONFIG.mensajeResena), instagram: CONFIG.instagram, facebook: CONFIG.facebook };
document.querySelectorAll("[data-enlace]").forEach(a => a.href = enlaces[a.dataset.enlace]);
