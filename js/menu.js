const el = (tag, clase, texto) => {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto) e.textContent = texto;
  return e;
};
for (const [categoria, productos] of MENU) {
  const seccion = el("section", "categoria"), lista = el("ul");
  for (const [nombre, precio, descripcion] of productos) {
    const item = el("li");
    item.append(el("span", "nombre", nombre), el("span", "precio", "$" + precio));
    if (descripcion) item.append(el("p", "", descripcion));
    lista.append(item);
  }
  seccion.append(el("h2", "", categoria), lista);
  document.getElementById("carta").append(seccion);
}
