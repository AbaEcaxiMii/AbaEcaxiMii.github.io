function tocarSom(idImagem, arquivoSom, volume = 0.5) {
  const imagem = document.getElementById(idImagem);
  if (!imagem) {
    console.warn(`Elemento com id "${idImagem}" não encontrado.`);
    return;
  }
  imagem.addEventListener('click', () => {
    const som = new Audio(arquivoSom);
    som.volume = volume;
    som.play();
  });
}

tocarSom("Flowery_voiceclip_don't_you_like_serving_humans", "sons/Flowery_voiceclip_don't_you_like_serving_humans.wav");
tocarSom("Flowery_voiceclip_here_I_come_San_Frandisco", "sons/Flowery_voiceclip_here_I_come_San_Frandisco.wav");
tocarSom("Flowery_voiceclip_flowers_blooms_in_your_heart", "sons/Flowery_voiceclip_flowers_blooms_in_your_heart.wav");
