// Carta: ["Nombre", "Precio", "Descripción (opcional)"]
const perro = (inicio, queso) => `${inicio}, verduras, salsas, papita ripio, jamón, queso ${queso}, tocineta, papas a la francesa con salsas y queso costeño.`;
const piz = "queso, pimentón, cebolla y maíz.";
const sand = "papita ripio, lechuga y papas a la francesa acompañadas con salsas de la casa.";
const asado = "patacón o papas a la francesa, ensalada.";
const ham = "lechuga crespa, tomate, cebolla, papas a la francesa con salsas y queso costeño.";
const salchi = "papas a la francesa, salsas, queso costeño y verduras.";

const MENU = [
["Pizzetas", [
 ["Pizzeta Jamón","13.000","Jamón y queso."],
 ["Pizzeta Hawaiana","14.000","Jamón, queso y piña."],
 ["Pizzeta Bocadillo","14.000","Jamón, queso y bocadillo."],
 ["Pizzeta con Vegetales","15.000","Queso, pimentón, maíz, cebolla, tomate y champiñones, jamón."],
 ["Pizzeta Peperoni","16.000","Queso y pepperoni."],
 ["Pizzeta Champiñón","16.000","Jamón, queso, champiñones, pimentón, cebolla y maíz."],
 ["Choripizzeta","15.000",`Chorizo, jamón, ${piz}`],
 ["Butipizzeta","15.000",`Butifarra, jamón, ${piz}`],
 ["Choributipizzeta","16.000","Chorizo, butifarra, pimentón, cebolla y maíz."],
 ["Pizzeta Especial","19.000",`Pollo, jamón, ${piz}`],
 ["Maxipizzeta","19.000",`Pollo, chorizo, butifarra, jamón, ${piz}`],
 ["Pizzeta Ranchera","20.000",`Ranchera, jamón, ${piz}`],
 ["Pizzeta Loca","23.000",`Pollo, cerdo, chorizo, butifarra, jamón, ${piz}`]]],
["Perros", [
 ["Perro Normal","7.000"],
 ["Perra","11.000","Salchicha, verduras, salsa, papa ripio, jamón, queso mozzarella, papas a la francesa."],
 ["Perro Hawaiano","13.000","Salchicha, piña trocitos, verduras, salsas, papita perro, papas a la francesa con salsas y queso costeño."],
 ["Perro Especial","14.000","Salchicha, butifarra, chorizo, verduras, salsas, papita ripio, jamón, queso costeño, papas a la francesa con salsas y queso costeño."],
 ["Butiperro","14.000",perro("Butifarra","doble crema")],
 ["Choriperro","14.000",perro("Chorizo","doble crema")],
 ["Perra Aser","14.000","Salchicha, verduras, salsas, papita ripio, jamón, queso mozzarella, tocineta, papas a la francesa con chorizo, salsas y queso costeño."],
 ["Perro Aser","17.000","Pechuga, butifarra, maíz, verduras, salsas, papita ripio, jamón, queso doble crema, tocineta, papas a la francesa con chorizo, salsas y queso costeño."],
 ["Perro Ranchero","17.000",perro("Ranchera","doble crema")],
 ["Polli Perro","17.000",perro("Pechuga","mozzarella")],
 ["Combiperro","18.000",perro("Pechuga, cerdo, chorizo, butifarra","mozzarella")]]],
["Micheladas", [["Tradicional","7.000"],["Mango","10.000"],["Maracuyá","10.000"],["Cereza","10.000"],["Fresa","10.000"],["Frutos Rojos","12.000"],["Maracumango","12.000"]]],
["Sándwiches", [
 ["Sándwich Jamón y Queso","15.000",`Pan artesanal, doble jamón, doble queso mozzarella, tomate, cebolla, ${sand}`],
 ["Sándwich de Pollo","18.000",`Pan artesanal, pechuga, jamón, queso mozzarella, tomate, cebolla, ${sand}`],
 ["Sándwich Lomito","18.000",`Pan artesanal, lomito de cerdo, jamón, queso mozzarella, tomate, cebolla, ${sand}`]]],
["Adiciones", [["Salsa Tártara","2.000"],["Chorizo","3.000"],["Ranchera","6.000"],["Salchicha","2.000"],["Maíz","3.000"],["Gratinado","5.000"],["Butifarra","3.000"],["Papas a la Francesa","6.000"],["Tocineta","5.000"]]],
["Salchipapas", [
 ["Salchipapa Normal","13.000","Salchicha, "+salchi],
 ["Butipapa","16.000","Butifarra, "+salchi],
 ["Choripapa","17.000","Chorizo, "+salchi],
 ["Chori-Buti-Papa","18.000","Chorizo, butifarra, "+salchi],
 ["Salchipapa Especial","18.000","Salchicha, chorizo, butifarra, "+salchi],
 ["Salchipapa Ranchera","18.000","Ranchera, "+salchi],
 ["Pollipapa","19.000","Pollo, "+salchi],
 ["Lomipapa","20.000","Cerdo, "+salchi]]],
["Combipapas", [
 ["Maxi Combi","24.000","Cerdo, pechuga, chorizo, butifarra, maíz, tocineta, "+salchi],
 ["Combipapas","19.000","Cerdo, pechuga, chorizo, butifarra, "+salchi],
 ["Megacombi","45.000"],
 ["Extracombi Familiar","55.000"]]],
["Desgranados", [
 ["Desgranado Normal","27.000","Pechuga, chorizo, maíz, papas a la francesa, queso gratinado, tocineta, salsas y verduras."],
 ["Desgranado con Todo","30.000","Cerdo, pechuga, chorizo, butifarra, tocineta, maíz, queso gratinado, papas a la francesa, salsas y verduras."]]],
["Asados", [
 ["Pechuga","23.000","Pechuga, "+asado],["1/2 Pechuga","19.000"],
 ["Cerdo","23.000","Cerdo, "+asado],["1/2 Cerdo","19.000"],
 ["Mixto","24.000","Pechuga y cerdo, "+asado],
 ["Pechuga Americana","27.000","Pechuga gratinada, "+asado]]],
["Hamburguesas", [
 ["Hamburguesa Normal","18.000","Pan artesanal, carne casera, jamón, queso mozzarella, "+ham],
 ["Hamburguesa de Pollo","18.000","Pan artesanal, pechuga, jamón, queso mozzarella, "+ham],
 ["Hamburguesa Doble Carne","24.000","Pan artesanal, carne casera, jamón, queso mozzarella, tocineta, "+ham],
 ["Hamburguesa Mixta","24.000","Pan artesanal, carne casera, pechuga, jamón, queso mozzarella, tocineta, salsas, lechuga crespa, tomate, cebolla, papas a la francesa con queso costeño."],
 ["Hamburguesa Sabanera","24.000","Pan artesanal, carne casera, queso costeño a la plancha, tajadas amarillas, jamón, queso mozzarella, tocineta, "+ham],
 ["Hamburguesa Especial","29.000","Pan artesanal, carne casera, jamón, queso mozzarella, tocineta, papas a la francesa con salchicha, chorizo, butifarra, salsas y queso costeño."]]]
];
