/* Cardápio do Drive in Burger — aba na tela de acompanhamento do cliente. */
(function () {
  "use strict";
  var LINK = "https://pratodigital.com.br/driveinburger/";
  var C = [
    { id: "exec", nome: "Executivos", nota: "Somente no almoço", itens: [
      ["Frango à Milanesa", "39,90", "Arroz, Frango à Milanesa, Purê de Batata, Alface e Tomate"],
      ["Frango na Chapa", "39,90", "Arroz, Filé de Frango, Batata Frita, Farofa, Alface e Tomate"],
      ["Contra Filé na Chapa", "44,70", "Arroz, Contra Filé na Chapa, Batata Frita, Farofa, Alface e Tomate"],
      ["Frango a Parmegiana", "48,90", "Frango Empanado com Molho de Tomate, Queijo, Arroz e Fritas"],
      ["Bife à Parmegiana", "54,90", "Bife de Alcatra Empanado c/ Molho de Tomate, Queijo, Arroz e Batata Frita"],
      ["Bife à Milanesa", "45,40", "Arroz, Bife de Alcatra à Milanesa, Purê de Batata, Alface e Tomate"],
      ["Bife Acebolado", "46,20", "Arroz, Bife de Alcatra Acebolado, Batata Frita, Farofa, Alface e Tomate"],
      ["Alcatra na Chapa", "48,90", "Arroz, Bife de Alcatra, Batata Frita, Ovo, Farofa, Alface e Tomate"],
      ["Adicionais", "", "Ovo Frito ou Cozido / Feijão / Purê ou Maionese de Batata / Legumes refogados"]
    ]},
    { id: "porc", nome: "Porções", itens: [
      ["Batata Frita Individual", "15,90", ""],
      ["Batata Frita Média", "36,70", "Batata Frita e Maionese Artesanal"],
      ["Fritas Especial", "48,90", "Batata Frita, Queijo Cheddar, Bacon e Cebola Crispy"],
      ["Alcatra e Fritas", "86,40", "Alcatra em Cubos e Batata Frita"],
      ["Mini Pastel", "31,40", "Carne, Queijo ou Misto"],
      ["Frango", "56,40", "Filé de Frango em Cubos"],
      ["Onion Rings", "38,70", ""],
      ["Fritas e Onion Rings", "37,40", ""]
    ]},
    { id: "sal", nome: "Saladas", itens: [
      ["Caesar Salad", "37,90", "Alface Crespa, Mix de Folhas, Tomate, Rúcula, Ovo Cozido e Croutons"],
      ["Caesar Salad com Frango", "43,70", "Alface Crespa, Mix de Folhas, Tomate, Rúcula, Ovo Cozido, Croutons e Frango"],
      ["Caesar Salad com Alcatra", "49,70", "Alface Crespa, Mix de Folhas, Tomate, Rúcula, Ovo Cozido, Croutons e Alcatra"],
      ["Bacon Stick Salad", "42,90", "Mix de Folhas, Cenoura Ralada, Repolho Roxo, Bacon, Tiras de Massa Crocante e Molho Especial"],
      ["Salada Crocante de Frango", "45,40", "Alface Americana, Tomate cereja, Milho, Pepino, Repolho roxo, Frango desfiado, Batata Palha e Molho Especial"]
    ]},
    { id: "kids", nome: "Menu Kids", itens: [
      ["Mini Cheeseburger + Fritas Kids", "29,40", ""],
      ["Empanadinhos de Frango + Fritas Kids", "28,40", ""],
      ["Almoço Hamburguinho", "29,40", ""],
      ["Almoço Empanadinhos de Frango", "28,40", ""],
      ["Almoço Filé de Frango Kids", "29,90", ""],
      ["Almoço Alcatra Kids", "37,40", ""]
    ]},
    { id: "sand", nome: "Sanduíches", itens: [
      ["Cheese Burger", "24,70", "Pão de Hamburger, Hamburger, Queijo e Maionese Artesanal"],
      ["Cheese Burger Fraldinha", "32,90", "Pão de Hamburger, Hamburger de Fraldinha, Queijo Cheddar, Maionese Defumada"],
      ["Duplo Cheese Burger", "34,70", "Pão de Hamburger, dois Hamburgers, Queijo duplo e Maionese Artesanal"],
      ["Cheese Salada", "35,70", "Pão de Hamburger, Hamburger, Queijo, Presunto, Ervilha, Alface, Tomate e Maionese Artesanal"],
      ["Cheese Salada Egg", "37,40", "Pão de Hamburger, Hamburger, Queijo, Presunto, Ovo, Ervilha, Alface, Tomate e Maionese Artesanal"],
      ["Cheese Salada Bacon", "39,90", "Pão de Hamburger, Hamburger, Queijo, Presunto, Bacon, Ervilha, Alface, Tomate e Maionese Artesanal"],
      ["Cheese Salada Egg Bacon", "41,70", "Pão de Hamburger, Hamburger, Queijo, Presunto, Bacon, Ovo, Ervilha, Alface, Tomate e Maionese Artesanal"],
      ["Duplo Burger Cheddar", "39,90", "Pão de Hamburger, dois Hamburgers, Queijo Cheddar, Alface, Tomate e Maionese Artesanal"],
      ["Top Cheese Frango", "37,90", "Pão de Hamburger, Frango Fatiado, Queijo, Requeijão Cremoso, Batata palha, Alface, Milho e Tomate"],
      ["Cheese Frango Empanado", "35,70", "Pão de Hamburger, Frango Empanado, Queijo, Alface Americana e Maionese Artesanal"],
      ["Cheese Salada Alcatra", "43,40", "Pão de Hamburger, Alcatra Fatiada, Queijo, Alface, Tomate e Maionese Artesanal"],
      ["Top Cheese Alcatra", "45,40", "Pão de Hamburger, Alcatra Fatiada, Queijo, Alface Americana, Rúcula, Tomate Seco e Maionese Artesanal"],
      ["Crispy & Barbecue", "36,70", "Pão Crocante, Hamburger Tradicional, Queijo Cheddar, Molho Barbecue, Cebola Crispy e Maionese Artesanal"],
      ["Cheese Frango Salada", "35,70", "Pão de Hamburger, Frango Fatiado, Queijo, Alface, Tomate e Maionese Artesanal"],
      ["Cheese Frango Crocante", "40,90", "Pão de Hamburger, Frango Fatiado, Queijo Cheddar, Cebola crispy, Bacon, Alface, Tomate e Maionese Artesanal"]
    ]},
    { id: "esp", nome: "Especiais", itens: [
      ["Costela Melt", "59,90", "Pão de hambúrguer, costela desfiada, cheddar cremoso, maionese defumada e rúcula acompanhado de batata frita"],
      ["Prime Burger Fraldinha", "59,90", "Pão Crocante, Hamburger de Fraldinha, Bacon, Queijo Cheddar, Alface Americana, Tomate, Maionese Artesanal e Batata Frita"],
      ["Cheddar Bacon Crispy", "59,90", "Pão de Hamburger, Hamburger de Fraldinha, Bacon, Queijo Cheddar Cremoso, Cheddar Fatiado, Maionese Artesanal e Batata Frita"],
      ["American Sandwich", "57,40", "Pão de Hamburger, Hamburger Tradicional, Cebola crocante, Molho Barbecue, Alface Americana, Tomate, Maionese Artesanal e Batata Frita"],
      ["Veggie Crispy", "56,70", "Pão Crocante, Hamburger Vegetariano (de lentilha e soja), Queijo Cheddar, Alface, Tomate, Cebola Crispy, Maionese Artesanal e Batata Frita"]
    ]},
    { id: "abe", nome: "Abertos", itens: [
      ["Big Halley Fraldinha", "69,70", "Pão de Hamburger, Hamburger de Fraldinha, Queijo Mussarela, Presunto, Bacon, Ovo, Ervilha, Milho Verde, Alface, Tomate, Maionese Artesanal e Batata Frita"],
      ["Big Halley Hamburger", "65,90", "Pão de Hamburger, Hamburger Tradicional, Queijo Mussarela, Presunto, Bacon, Ovo, Ervilha, Milho Verde, Alface, Tomate, Maionese Artesanal e Batata Frita"],
      ["Big Halley Frango", "65,90", "Pão de Hamburger, Frango, Queijo Mussarela, Presunto, Bacon, Ovo, Ervilha, Milho Verde, Alface, Tomate, Pepino, Maionese Artesanal e Batata Frita"],
      ["Big Halley Alcatra", "74,40", "Pão de Hamburger, Alcatra, Queijo Mussarela, Presunto, Bacon, Ovo, Ervilha, Milho Verde, Alface, Tomate, Maionese Artesanal e Batata Frita"],
      ["American Burger", "78,40", "Pão de Hamburger, quatro Hamburgers Tradicionais, Queijo Mussarela, Cebola Crispy, Molho Barbecue, Alface Americana, Tomate, Maionese Artesanal e Batata Frita"]
    ]},
    { id: "sob", nome: "Sobremesas", itens: [
      ["Taça da Felicidade de Morango", "37,90", ""],
      ["Mini Taça da Felicidade", "29,70", ""],
      ["Petit Gâteau", "31,40", ""],
      ["Milkshake", "32,70", ""],
      ["Colegial", "29,70", "1 Bola de Sorvete com Cobertura e Farofa Doce"],
      ["Sundae", "39,40", "Peanut, Collors ou Chocoball"],
      ["Banana Split", "54,90", "3 Bolas de Sorvete, Banana, Tubetes, Chantilly, Cobertura, Farofa Doce e Cerejas"],
      ["Pudim de Leite", "14,90", "Clássicos — só um docinho"],
      ["Brigadeiro de Colher", "14,90", "Clássicos — só um docinho"],
      ["Cocada de Colher", "14,90", "Clássicos — só um docinho"]
    ]},
    { id: "beb", nome: "Bebidas", itens: [
      ["Água Mineral", "6,20", "Com ou sem gás"],
      ["Refrigerante em Lata", "9,20", "Coca-Cola, Coca-Cola Zero, Guaraná Antarctica, Guaraná Antarctica Zero ou Fanta"],
      ["H2O Limoneto", "10,90", ""],
      ["Schweppes Tônica ou Citrus", "9,90", ""],
      ["Pink Lemonade", "12,40", ""],
      ["Soda Italiana", "11,90", "Tangerina, Morango, Maçã Verde ou Amora"],
      ["Suco de Laranja Integral", "11,40", "300 ml · 500 ml: 16,20"],
      ["Suco de Limão Natural", "9,90", "300 ml · 500 ml: 13,90"],
      ["Limonada Suíça com leite condensado", "12,70", "300 ml · 500 ml: 17,90"],
      ["Polpa Congelada — Morango com água", "10,40", "300 ml · 500 ml: 15,90"],
      ["Polpa Congelada — Morango com leite", "12,40", "300 ml · 500 ml: 17,90"],
      ["Polpa Congelada — Maracujá com água", "13,70", "300 ml · 500 ml: 17,90"],
      ["Polpa Congelada — Maracujá com leite", "15,70", "300 ml · 500 ml: 19,90"],
      ["Chopp 300 ml", "16,40", ""],
      ["Patagônia IPA Long Neck", "16,40", ""],
      ["Heineken Long Neck", "15,90", ""],
      ["Gin Tônica", "27,90", "Tangerina, Morango, Maçã Verde ou Amora"],
      ["Caipirinha c/ Vodka — Limão", "26,40", ""],
      ["Caipirinha c/ Vodka — Morango", "29,70", ""]
    ]}
  ];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function build() {
    var h = '<div class="cd-chips" id="cdChips">' + C.map(function (c) { return '<button type="button" data-cat="' + c.id + '">' + esc(c.nome) + "</button>"; }).join("") + "</div>";
    C.forEach(function (c) {
      h += '<section class="cd-sec" id="cd-' + c.id + '"><h3>' + esc(c.nome) + "</h3>" + (c.nota ? '<p class="cd-nota">' + esc(c.nota) + "</p>" : "");
      c.itens.forEach(function (i) {
        h += '<div class="cd-item"><div class="cd-l"><b>' + esc(i[0]) + "</b>" + (i[2] ? "<span>" + esc(i[2]) + "</span>" : "") + "</div>" + (i[1] ? '<div class="cd-p">R$ ' + i[1] + "</div>" : "") + "</div>";
      });
      h += "</section>";
    });
    h += '<a class="cd-link" href="' + LINK + '" target="_blank" rel="noopener">Abrir o cardápio digital completo</a>';
    return h;
  }
  function init() {
    var bp = document.getElementById("tabBtnPos"), bc = document.getElementById("tabBtnCard"),
        pp = document.getElementById("tabPos"), pc = document.getElementById("tabCard");
    if (!bp || !bc || !pp || !pc) return;
    pc.innerHTML = build();
    function show(card) {
      pp.hidden = card; pc.hidden = !card;
      bp.classList.toggle("on", !card); bc.classList.toggle("on", card);
      bp.setAttribute("aria-selected", String(!card)); bc.setAttribute("aria-selected", String(card));
      if (card) window.scrollTo(0, 0);
    }
    bp.onclick = function () { show(false); };
    bc.onclick = function () { show(true); };
    var go = document.getElementById("btnCardapio"); if (go) go.onclick = function () { show(true); };
    pc.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-cat]"); if (!b) return;
      var el = document.getElementById("cd-" + b.getAttribute("data-cat")); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
