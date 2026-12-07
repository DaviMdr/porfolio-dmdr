/**
 * Mapa da ilustração public/scene/cena.webp (1672 × 941).
 * Todas as coordenadas estão em pixels da imagem original, com origem no
 * canto superior esquerdo. Se a ilustração for trocada, é aqui que se
 * ajustam olhos, bolhas e peças animadas.
 */
export const SCENE = {
  src: "scene/cena.webp",
  /** Versão de 960 px para telas estreitas (gerada por art/gerar_variacoes.py). */
  srcSmall: "scene/cena-960.webp",
  width: 1672,
  height: 941,
};

export type Point = [number, number];

export type EyeMap = {
  /** Contorno do branco do olho; a pupila nova é recortada por ele. */
  outline: Point[];
  /** Pupila como desenhada (repouso). O topo fica acima do contorno e é cortado pela pálpebra. */
  pupil: { cx: number; cy: number; rx: number; ry: number };
  /** Limites do centro da pupila ao olhar em volta. */
  range: { minX: number; maxX: number; minY: number; maxY: number };
  /** Topo e base do olho, para a pálpebra do piscar. */
  top: number;
  bottom: number;
};

export const COLORS = {
  eyeWhite: "#f9dbca",
  pupil: "#130c0c",
  skin: "#f0976c",
  line: "#140d0d",
};

export const EYES: EyeMap[] = [
  {
    // contorno calculado a partir dos pixels do branco do olho (casco convexo)
    outline: [[753, 413], [754, 406], [756, 396], [757, 392], [759, 386], [760, 384], [761, 383], [764, 382], [802, 379], [810, 379], [819, 380], [824, 381], [828, 382], [835, 384], [841, 386], [848, 389], [852, 391], [855, 393], [855, 401], [853, 415], [852, 420], [849, 432], [847, 439], [844, 448], [841, 454], [823, 471], [821, 472], [816, 474], [809, 476], [800, 477], [796, 477], [786, 476], [780, 475], [776, 474], [773, 473], [771, 472], [766, 467], [763, 463], [759, 457], [757, 452], [756, 449], [754, 441], [753, 434]],
    pupil: { cx: 781.5, cy: 410, rx: 20.5, ry: 45 },
    range: { minX: 779, maxX: 828, minY: 404, maxY: 422 },
    top: 379,
    bottom: 477,
  },
  {
    outline: [[894, 427], [895, 418], [897, 406], [900, 394], [945, 392], [948, 392], [957, 393], [974, 396], [989, 400], [998, 403], [1006, 406], [1013, 409], [1023, 414], [1028, 417], [1028, 421], [1027, 429], [1026, 435], [1025, 440], [1024, 444], [1021, 453], [1016, 465], [1013, 471], [999, 485], [995, 488], [990, 491], [980, 496], [977, 497], [949, 497], [940, 495], [932, 493], [924, 490], [916, 486], [913, 484], [911, 482], [900, 468], [897, 462], [895, 454], [894, 446]],
    pupil: { cx: 922, cy: 426, rx: 23, ry: 43 },
    range: { minX: 920, maxX: 990, minY: 420, maxY: 440 },
    top: 392,
    bottom: 497,
  },
];

/** Ponto entre os olhos, de onde a direção do olhar é medida. */
export const GAZE_ORIGIN: Point = [850, 425];

export type Hotspot = { x: number; y: number; w: number; h: number; rotate: number };

/** Bolhas desenhadas na ilustração, pelo id do pensamento em data/thoughts.ts. */
export const BUBBLES: Record<string, Hotspot> = {
  csharp: { x: 334, y: 34, w: 356, h: 160, rotate: -5 },
  python: { x: 222, y: 236, w: 354, h: 148, rotate: -2 },
  web: { x: 208, y: 410, w: 324, h: 140, rotate: -3 },
  ml: { x: 1194, y: 40, w: 350, h: 152, rotate: 7 },
  jogos: { x: 1304, y: 282, w: 334, h: 146, rotate: -5 },
};

/** Margem (px da imagem) que a bolha HTML ganha para cobrir a borda e o brilho da desenhada. */
export const BUBBLE_COVER = 12;

/** Onde aparecem bolhas que não estão desenhadas (novidades). */
export const EXTRA_BUBBLE_SLOTS: Hotspot[] = [{ x: 1345, y: 598, w: 290, h: 100, rotate: -4 }];

/** Gato dormindo: respira escalando a própria silhueta a partir da base. */
export const CAT = {
  outline: [
    [0, 790], [60, 768], [150, 758], [158, 700], [172, 655], [190, 638], [240, 670], [300, 670],
    [356, 630], [386, 678], [406, 738], [442, 784], [497, 798], [508, 842], [0, 852],
  ] as Point[],
  anchor: [250, 850] as Point,
};

/** Pequenos traços de "!" que pulsam. */
export const SPARKS: Hotspot[] = [
  { x: 732, y: 28, w: 96, h: 108, rotate: 0 },
  { x: 1262, y: 486, w: 110, h: 100, rotate: 0 },
  { x: 1262, y: 196, w: 100, h: 84, rotate: 0 },
  { x: 244, y: 594, w: 80, h: 60, rotate: 0 },
];

/** Logos </> que brilham. */
export const GLOWS: Hotspot[] = [
  { x: 905, y: 822, w: 128, h: 96, rotate: 0 },
  { x: 1494, y: 848, w: 96, h: 74, rotate: 0 },
];
