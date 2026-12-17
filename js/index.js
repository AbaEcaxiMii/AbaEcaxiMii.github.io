let carrinho = [];
let som = new Audio(); //nenhum som, só pra ter algo "tocando"
function tocarSom(id_img, arquivo_som) {
  const imagem = document.getElementById(id_img);
  if (!imagem) {
    console.warn(`Elemento com id "${id_img}" não encontrado.`);
    return;
  }
  imagem.addEventListener('click', () => {
    som.pause(); //interrompe o audio anterior
    som.currentTime = 0

    som = new Audio(arquivo_som); //toca o sfx yay
    som.volume = 0.5; //tava muito alto então eu diminui um pouco, era mais fácil que abaixar os arquivos em si
    som.play();
  });
}

/*Mesma coisa do anterior, porem mais simples pra ser usada em funções */
function tocarSom_normal(arquivo_som) {
  som.pause();
  som.currentTime = 0;
  som = new Audio(arquivo_som);
  som.volume = 0.5;
  som.play();
}

tocarSom("Flowery_voiceclip_don't_you_like_serving_humans", "../sons/Flowery_voiceclip_don't_you_like_serving_humans.wav");
tocarSom("Flowery_voiceclip_here_I_come_San_Frandisco", "../sons/Flowery_voiceclip_here_I_come_San_Frandisco.wav");
tocarSom("Flowery_voiceclip_no,_no,_no", "../sons/Flowery_voiceclip_no,_no,_no.wav");
tocarSom("Flowery_voiceclip_all_according_to_all_according_to_plant", "../sons/Flowery_voiceclip_all_according_to_all_according_to_plant.wav");
tocarSom("Flowery_voiceclip_great_style", "../sons/Flowery_voiceclip_great_style.wav");
tocarSom("Flowery_voiceclip_heh,_it's_my_Jarona", "../sons/Flowery_voiceclip_heh,_it's_my_Jarona.wav");
tocarSom("Flowery_voiceclip_lend_me_your_power", "../sons/Flowery_voiceclip_lend_me_your_power.wav");
tocarSom("Flowery_voiceclip_one_more_for_the_fans", "../sons/Flowery_voiceclip_one_more_for_the_fans.wav");
tocarSom("Flowery_voiceclip_they're_eating_my_flesh", "../sons/Flowery_voiceclip_they're_eating_my_flesh.wav");
tocarSom("Flowery_voiceclip_try_my_flavor", "../sons/Flowery_voiceclip_try_my_flavor.wav");
tocarSom("Flowery_voiceclip_what_a_predictable_creature", "../sons/Flowery_voiceclip_what_a_predictable_creature.wav");
tocarSom("Flowery_voiceclip_your_dad's_my_best_friend", "../sons/Flowery_voiceclip_your_dad's_my_best_friend.wav");
tocarSom("Flowery_voiceclip_flowers_blooms_in_your_heart", "../sons/Flowery_voiceclip_flowers_blooms_in_your_heart.wav");
tocarSom("Flowery_voiceclip_goodbye", "../sons/Flowery_voiceclip_goodbye.wav");

let paginaAtual = window.location.pathname.split('/').pop()

const fundos = {
  'loja.html': {src:'../img/pink_shop.png',var: '--altura_pink_shop' }, //tem que deixar as variáveis assim, mais fácil de ler
  'index.html': {src:'../img/sunrise-deltarune.960x540.gif',var: '--altura_sunrise' },
};

const config = fundos[paginaAtual];

if (config) {
  const img = new Image();

  function ajustarAltura() {
    if (!img.naturalWidth) return; // segurança, evita checar algo que não existe
    const proporcao = img.naturalHeight / img.naturalWidth;
    const altura = Math.ceil(window.innerWidth * proporcao)
    document.documentElement.style.setProperty(config.var, altura + 'px');
    console.log(`${config.var} = ${altura}`);
  }
  img.onload = ajustarAltura;
  img.src = config.src; // seta UMA vez só

  window.addEventListener('resize', ajustarAltura);
}

let moedas_rosas = 9;

const spr_altar = [
  "../img/altar_aqua_0.png",
  "../img/altar_seth_0.png",
  "../img/altar_blue_0.png",
  "../img/altar_yellow_0.png",
  "../img/altar_orange_0.png",
  "../img/altar_green_0.png",
  "../img/altar_flowery_0.png",
  "../img/altar_aqua_1.png",
  "../img/altar_seth_1.png",
  "../img/altar_blue_1.png",
  "../img/altar_yellow_1.png",
  "../img/altar_orange_1.png",
  "../img/altar_green_1.png",
  "../img/altar_flowery_1.png",
];

/*hover = mouse em cima da imagem*/

let itens_comprados = false;

const spr_item = [
  "../img/AquaKnife_item.png",
  "../img/SethSpecs_item.png",
  "../img/BlueShoes_item.png",
  "../img/YellowHat_item.png",
  "../img/O.Glove_item.png",
  "../img/GreenApron_item.png",
  "../img/FloweryScarf_item.png"
];

function desenharCarrinho() {
  const container = document.getElementById("carrinho_itens");
  container.innerHTML = ""; /*Deleta tudo e lê de novo para desenhar*/

  carrinho.forEach(id => {
    const spr_item_carrinho = document.createElement("img");
    spr_item_carrinho.src = spr_item[id];
    spr_item_carrinho.classList.add("sprite_carrinho");
    container.appendChild(spr_item_carrinho);
  });

  document.getElementById("moedas").textContent = `${moedas_rosas} Moedas rosas`;
}

/*Muda o sprite se seu item está no carrinho*/
function atualizar_sprite_altar(num) {
  const altar = document.getElementById("altar-" + num);
  if (!altar) return;

  const noCarrinho = carrinho.includes(num);

  let num_i;
  if (noCarrinho) {
    num_i = num + 7;
  } else {
    num_i = num;
  }

  altar.src = spr_altar[num_i]
}

function atualizar_todos_altars() {
  spr_altar.forEach((_, i) => atualizar_sprite_altar(i));
}

function atualizar_flores_opacidade() {
  const flores = document.getElementById("flores_venda");
  if (!flores) return;

  if (itens_comprados) {
    flores.style.opacity = 0;
    flores.style.pointerEvents = "none"; //impede cliques enquanto invisível
  } else {
    flores.style.opacity = 1;
    flores.style.pointerEvents = "auto";
  }
}

function desenhar_botoes_loja() {
  const container = document.getElementById("loja_botoes");
  if (!container) return;

  if (itens_comprados) {
    container.innerHTML = `
      <button id="botao_outra_compra" onclick="realizar_outra_compra()">Realizar outra compra</button>
    `;
  } else {
    container.innerHTML = `
      <button id="botao_apagar_carrinho" onclick="apagar_carrinho()">Apagar carrinho</button>
      <button id="botao_comprar" onclick="comprar_carrinho()">Comprar</button>
    `;
  }
}

function imagem_altar(num) {
  const altar = document.getElementById("altar-" + num);
  if (!altar) return;

  desenhar_botoes_loja();
  atualizar_sprite_altar(num);

  /* Mudar o sprite se hover */
  altar.addEventListener("mouseenter", () => {
    if (!carrinho.includes(num)) {
      altar.src = spr_altar[num+7];
    }
  });

  altar.addEventListener("mouseleave", () => {
    atualizar_sprite_altar(num);
  });

  altar.addEventListener("click", () => {
    const id_item = carrinho.indexOf(num);
    if (id_item === -1) {
      if (moedas_rosas > 0) {
        if (num != 6) {
          tocarSom_normal("../sons/snd_equip.wav");
          moedas_rosas -= 3;
        } else {
          tocarSom_normal("../sons/Flowery_voiceclip_it's_all_yours.wav");
        }
        carrinho.push(num);
      } else {
        if (num != 6) {
          tocarSom_normal("../sons/snd_cantselect.wav");
        } else {
          tocarSom_normal("../sons/Flowery_voiceclip_it's_all_yours.wav");
          carrinho.push(num);
        }
      }
    } else {
      carrinho.splice(id_item, 1);
      if (num != 6) {
        tocarSom_normal("../sons/snd_item.wav");
        moedas_rosas += 3;
      } else {
        tocarSom_normal("../sons/Flowery_voiceclip_get_a_chance_1.wav");
      }
    }
    desenharCarrinho();
    atualizar_sprite_altar(num); // Técnicamente não precisa disso, mas ai quando vc clica no personagem pra TIRAR seu item do carrinho ele volta ao estado padrão, parece que ele ficou decepcionado, dá um pouco mais vida
    console.log(carrinho);
  });
}

spr_altar.forEach((_, i) => imagem_altar(i));

function apagar_carrinho() {
  if (carrinho.length > 0) {
    tocarSom_normal("../sons/snd_dogresidue.wav");
    carrinho = [];
    moedas_rosas = 9;
    desenharCarrinho();
    atualizar_todos_altars()
    console.log(carrinho);
  } else {
    tocarSom_normal("../sons/snd_cantselect.wav");
  }
}

function comprar_carrinho() {
  if (carrinho.length > 0) {
    tocarSom_normal("../sons/snd_buyitem.wav");
    itens_comprados = true;
    desenhar_botoes_loja();
    atualizar_flores_opacidade();
    document.getElementById("moedas").textContent = `Obrigado por assistir nosso sonho!`;
  } else {
    tocarSom_normal("../sons/snd_cantselect.wav");
  }
}

function realizar_outra_compra() {
  apagar_carrinho();
  tocarSom_normal("../sons/snd_save.wav");
  itens_comprados = false;
  desenharCarrinho();
  atualizar_todos_altars()
  atualizar_flores_opacidade();
  desenhar_botoes_loja();
}
