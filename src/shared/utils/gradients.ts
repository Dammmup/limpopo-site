const GRADIENTS = [
  'linear-gradient(135deg, #FFE3D6 0%, #FFD166 100%)',
  'linear-gradient(135deg, #DDF3E4 0%, #8BC99C 100%)',
  'linear-gradient(135deg, #DCEBFF 0%, #B794F4 100%)',
  'linear-gradient(135deg, #FFDDE9 0%, #FF9F7D 100%)',
  'linear-gradient(135deg, #D9F2EF 0%, #60A5FA 100%)',
  'linear-gradient(135deg, #FFF1C9 0%, #F78FB3 100%)',
];

/** Яркий фон-заглушка для фото и обложек новостей */
export const galleryGradient = (i: number) => GRADIENTS[i % GRADIENTS.length];
