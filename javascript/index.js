let som = new Audio() //nenhum som, só pra ter algo "tocando"
function tocarSom(id_img, arquivo_som, volume = 0.5) {
  const imagem = document.getElementById(id_img);
  if (!imagem) {
    console.warn(`Elemento com id "${id_img}" não encontrado.`);
    return;
  }
  imagem.addEventListener('click', () => {
    som.pause(); //interrompe o audio anterior
    som.currentTime = 0

    som = new Audio(arquivo_som); //toca o sfx yay
    som.volume = volume;
    som.play();
  });
}

tocarSom("Flowery_voiceclip_don't_you_like_serving_humans", "sons/Flowery_voiceclip_don't_you_like_serving_humans.wav");
tocarSom("Flowery_voiceclip_here_I_come_San_Frandisco", "sons/Flowery_voiceclip_here_I_come_San_Frandisco.wav");
tocarSom("Flowery_voiceclip_no,_no,_no", "sons/Flowery_voiceclip_no,_no,_no.wav");
tocarSom("Flowery_voiceclip_all_according_to_all_according_to_plant", "sons/Flowery_voiceclip_all_according_to_all_according_to_plant.wav");
tocarSom("Flowery_voiceclip_great_style", "sons/Flowery_voiceclip_great_style.wav");
tocarSom("Flowery_voiceclip_heh,_it's_my_Jarona", "sons/Flowery_voiceclip_heh,_it's_my_Jarona.wav");
tocarSom("Flowery_voiceclip_lend_me_your_power", "sons/Flowery_voiceclip_lend_me_your_power.wav");
tocarSom("Flowery_voiceclip_one_more_for_the_fans", "sons/Flowery_voiceclip_one_more_for_the_fans.wav");
tocarSom("Flowery_voiceclip_they're_eating_my_flesh", "sons/Flowery_voiceclip_they're_eating_my_flesh.wav");
tocarSom("Flowery_voiceclip_try_my_flavor", "sons/Flowery_voiceclip_try_my_flavor.wav");
tocarSom("Flowery_voiceclip_what_a_predictable_creature", "sons/Flowery_voiceclip_what_a_predictable_creature.wav");
tocarSom("Flowery_voiceclip_your_dad's_my_best_friend", "sons/Flowery_voiceclip_your_dad's_my_best_friend.wav");
tocarSom("Flowery_voiceclip_flowers_blooms_in_your_heart", "sons/Flowery_voiceclip_flowers_blooms_in_your_heart.wav");

let paginaAtual = window.location.pathname.split('/').pop()

const fundos = {
  'loja.html': {src:'imagens/pink_shop.png',var: '--altura_pink_shop' }, //tem que deixar as variáveis assim, mais fácil de ler
  'index.html': {src:'imagens/sunrise-deltarune.960x540.gif',var: '--altura_sunrise' },
};

const config = fundos[paginaAtual];

if (config) {
  const img = new Image();

  function ajustarAltura() {
    if (!img.naturalWidth) return; // segurança
    const proporcao = img.naturalHeight / img.naturalWidth;
    const altura = Math.ceil(window.innerWidth * proporcao)
    document.documentElement.style.setProperty(
      config.var, altura + 'px'
    );
    console.log(`${config.var} = ${altura}`);
  }

  img.onload = ajustarAltura;
  img.src = config.src; // seta UMA vez só

  window.addEventListener('resize', ajustarAltura);
}
