export interface GambleMediaOverride {
  artworkUrl: string;
  galleryUrls: string[];
  cardImagePosition?: string;
}

/**
 * Canonical media overrides for all 115 manga gambles across 10 manga series:
 * - `artworkUrl` (首图 / galleryUrls[0]): official Japanese tankobon volume cover
 *   corresponding to the game's chapter arc.
 * - `galleryUrls[1..]`: visually audited original manga scans verified to match
 *   each specific game (mismatched / duplicate / blank pages removed or relocated).
 */
export const GAMBLE_MEDIA_BY_ID: Record<string, GambleMediaOverride> = {
  // ==================== 《噬谎者》全 21 场 ====================
  'usogui-oneshot-whip': {
    artworkUrl: '/assets/manga/vol/usogui_v01.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v01.jpg',
      '/assets/manga/usogui_oneshot.png',
    ],
    cardImagePosition: 'object-top',
  },
  'usogui-prologue-roulette': {
    artworkUrl: '/assets/manga/vol/usogui_v01.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v01.jpg',
      '/assets/manga/usogui_en/roulette_ch1_p25.png',
      '/assets/manga/usogui_en/roulette_ch1_p35.png',
      '/assets/manga/usogui_en/roulette_ch1_p15.png',
      '/assets/manga/usogui_en/roulette_p04.png',
      '/assets/manga/usogui_en/roulette_p09.png',
      '/assets/manga/usogui_en/roulette_p13.png',
      '/assets/manga/usogui_en/roulette_p17.png',
    ],
    cardImagePosition: 'object-top',
  },
  'abandoned-building': {
    artworkUrl: '/assets/manga/vol/usogui_v02.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v02.jpg',
      '/assets/aistudio/image_e9240f42.png',
      '/assets/manga/usogui_cn/cn_04.png',
      '/assets/manga/usogui_cn/cn_02.png',
      '/assets/manga/usogui_cn/cn_03.png',
      '/assets/manga/usogui_cn/cn_05.png',
    ],
    cardImagePosition: 'object-top',
  },
  'usogui-poker-shark': {
    artworkUrl: '/assets/manga/vol/usogui_v03.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v03.jpg',
      '/assets/manga/usogui_poker_shark.png',
    ],
    cardImagePosition: 'object-top',
  },
  'hangman-old-maid': {
    artworkUrl: '/assets/manga/vol/usogui_v04.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v04.jpg',
      '/assets/manga/usogui_cn/cn_07.png',
      '/assets/manga/usogui_cn/cn_09.png',
      '/assets/manga/usogui_cn/cn_08.png',
      '/assets/manga/usogui_cn/cn_10.png',
      '/assets/manga/usogui_hangman.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'labyrinth-zero': {
    artworkUrl: '/assets/manga/vol/usogui_v07.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v07.jpg',
      '/assets/manga/usogui_cn/cn_15.png',
      '/assets/manga/usogui_cn/cn_12.png',
      '/assets/manga/usogui_cn/cn_13.png',
      '/assets/manga/usogui_cn/cn_14.png',
      '/assets/manga/usogui_cn/cn_16.png',
      '/assets/manga/usogui_paper_labyrinth.png',
    ],
    cardImagePosition: 'object-top',
  },
  'minotaur-labyrinth': {
    artworkUrl: '/assets/manga/vol/usogui_v09.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v09.jpg',
      '/assets/manga/usogui_cn/cn_24.png',
      '/assets/manga/usogui_cn/cn_20.png',
      '/assets/manga/usogui_cn/cn_21.png',
      '/assets/manga/usogui_cn/cn_17.png',
      '/assets/manga/usogui_cn/cn_18.png',
      '/assets/manga/usogui_cn/cn_19.png',
      '/assets/manga/usogui_cn/cn_22.png',
      '/assets/manga/usogui_cn/cn_23.png',
      '/assets/manga/extra_jp_en/usogui_black_path.png',
      '/assets/manga/usogui_minotaur.png',
    ],
    cardImagePosition: 'object-top',
  },
  'bulls-womb': {
    artworkUrl: '/assets/manga/vol/usogui_v12.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v12.jpg',
      '/assets/manga/usogui_cn/cn_25.png',
      '/assets/manga/usogui_cn/cn_26.png',
      '/assets/manga/usogui_cn/cn_27.png',
      '/assets/manga/usogui_cn/cn_28.png',
      '/assets/manga/usogui_bullswomb.png',
    ],
    cardImagePosition: 'object-top',
  },
  'ky-declaration': {
    artworkUrl: '/assets/manga/vol/usogui_v15.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v15.jpg',
      '/assets/manga/usogui_cn/cn_30.png',
      '/assets/manga/usogui_cn/cn_29.png',
      '/assets/manga/usogui_cn/cn_31.png',
      '/assets/manga/usogui_ky.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'tower-of-karma': {
    artworkUrl: '/assets/manga/vol/usogui_v21.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v21.jpg',
      '/assets/manga/usogui_cn/cn_32.png',
      '/assets/manga/extra_jp_en/usogui_tower_match.png',
      '/assets/manga/usogui_tower.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'usogui-coin-push': {
    artworkUrl: '/assets/manga/vol/usogui_v25.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v25.jpg',
      '/assets/manga/usogui_cn/cn_33.png',
      '/assets/manga/usogui_cn/cn_34.png',
      '/assets/manga/usogui_cn/cn_35.png',
      '/assets/manga/usogui_coin_push.png',
    ],
    cardImagePosition: 'object-top',
  },
  battleship: {
    artworkUrl: '/assets/manga/vol/usogui_v27.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v27.jpg',
      '/assets/manga/usogui_cn/cn_36.png',
      '/assets/manga/usogui_cn/cn_37.png',
      '/assets/manga/extra_jp_en/usogui_battleship_game.png',
    ],
    cardImagePosition: 'object-top',
  },
  'usogui-bookstore': {
    artworkUrl: '/assets/manga/vol/usogui_v29.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v29.jpg',
      '/assets/manga/usogui_en/bookstore_p14.png',
      '/assets/manga/usogui_en/bookstore_p18.png',
      '/assets/manga/usogui_en/bookstore_p10.png',
      '/assets/manga/usogui_en/bookstore_p05.png',
      '/assets/manga/usogui_bookstore.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'usogui-four-gods': {
    artworkUrl: '/assets/manga/vol/usogui_v31.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v31.jpg',
      '/assets/manga/usogui_four_gods.png',
    ],
    cardImagePosition: 'object-top',
  },
  'usogui-colosseum': {
    artworkUrl: '/assets/manga/vol/usogui_v33.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v33.jpg',
      '/assets/manga/usogui_en/colosseum_p09.png',
      '/assets/manga/usogui_en/colosseum_p04.png',
      '/assets/manga/usogui_en/colosseum_p14.png',
      '/assets/manga/usogui_en/colosseum_p18.png',
    ],
    cardImagePosition: 'object-top',
  },
  'usogui-contradiction': {
    artworkUrl: '/assets/manga/vol/usogui_v36.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v36.jpg',
      '/assets/manga/usogui_en/contradiction_p04.png',
      '/assets/manga/usogui_en/contradiction_p09.png',
      '/assets/manga/usogui_en/contradiction_p14.png',
      '/assets/manga/usogui_contradiction.png',
    ],
    cardImagePosition: 'object-top',
  },
  protoporos: {
    artworkUrl: '/assets/manga/vol/usogui_v38.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v38.jpg',
      '/assets/manga/usogui_cn/cn_41.png',
      '/assets/manga/usogui_protoporos.jpg',
      '/assets/manga/usogui_cn/cn_38.png',
      '/assets/manga/usogui_cn/cn_39.png',
      '/assets/manga/usogui_cn/cn_40.png',
      '/assets/manga/usogui_en/fourgods_p09.png',
      '/assets/manga/usogui_en/fourgods_p14.png',
      '/assets/manga/usogui_en/hc427_p05.png',
      '/assets/manga/usogui_en/hc427_p15.png',
    ],
    cardImagePosition: 'object-top',
  },
  'hand-chopper': {
    artworkUrl: '/assets/manga/vol/usogui_v35.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v35.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'air-poker': {
    artworkUrl: '/assets/manga/vol/usogui_v40.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v40.jpg',
      '/assets/manga/usogui_cn/cn_42.png',
      '/assets/manga/usogui_cn/cn_43.png',
      '/assets/manga/usogui_cn/cn_45.png',
      '/assets/manga/usogui_cn/cn_44.png',
      '/assets/manga/usogui_air_poker.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'surpassing-the-leader': {
    artworkUrl: '/assets/manga/vol/usogui_v45.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v45.jpg',
      '/assets/manga/usogui_cn/cn_55.png',
      '/assets/manga/usogui_cn/cn_48.png',
      '/assets/manga/usogui_cn/cn_51.png',
      '/assets/manga/usogui_cn/cn_50.png',
      '/assets/manga/usogui_cn/cn_53.png',
      '/assets/manga/usogui_cn/cn_54.png',
      '/assets/manga/usogui_cn/cn_46.png',
      '/assets/manga/usogui_cn/cn_47.png',
      '/assets/manga/usogui_cn/cn_49.png',
      '/assets/manga/usogui_cn/cn_52.png',
      '/assets/manga/extra_jp_en/usogui_dth_rules_jp.jpg',
      '/assets/manga/usogui_stl.png',
    ],
    cardImagePosition: 'object-top',
  },
  'usogui-gonen': {
    artworkUrl: '/assets/manga/vol/usogui_v49.jpg',
    galleryUrls: [
      '/assets/manga/vol/usogui_v49.jpg',
      '/assets/manga/usogui_en/gonen_539_end_p07.png',
      '/assets/manga/usogui_en/gonen_p15.png',
      '/assets/manga/usogui_en/gonen539_p11.png',
      '/assets/manga/usogui_en/gonen539_p05.png',
      '/assets/manga/usogui_en/gonen539_p16.png',
      '/assets/manga/usogui_en/gonen_539_end_p02.png',
      '/assets/manga/usogui_en/gonen_539_end_p13.png',
      '/assets/manga/usogui_en/gonen_539_end_p17.png',
      '/assets/manga/extra_jp_en/usogui_gonen_panel.png',
      '/assets/manga/usogui_cn/cn_56.png',
      '/assets/manga/usogui_cn/cn_57.png',
      '/assets/manga/usogui_cn/cn_58.png',
      '/assets/manga/usogui_cn/cn_59.png',
      '/assets/manga/usogui_cn/cn_60.png',
      '/assets/manga/usogui_gonen.jpg',
    ],
    cardImagePosition: 'object-top',
  },

  // ==================== 《欺诈游戏》全 10 场 ====================
  'liar-round-one': {
    artworkUrl: '/assets/manga/vol/liar_game_v01.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v01.jpg',
      '/assets/manga/liar_cn/r1_p010.webp',
      '/assets/manga/liar_cn/r1_p022.webp',
      '/assets/manga/liar_cn/r1_p014.webp',
      '/assets/manga/liar_cn/r1_p018.webp',
      '/assets/manga/liar_cn/r1_p030.webp',
      '/assets/manga/liar_cn/r1_p050.webp',
      '/assets/manga/extra_jp_en/liar_r1_results_en.png',
      '/assets/manga/liar_round1.png',
    ],
    cardImagePosition: 'object-top',
  },
  'minority-rule': {
    artworkUrl: '/assets/manga/vol/liar_game_v02.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v02.jpg',
      '/assets/manga/liar_cn/minority_p024.webp',
      '/assets/manga/liar_cn/minority_p030.webp',
      '/assets/manga/liar_cn/minority_p036.webp',
      '/assets/manga/liar_cn/minority_p018.webp',
      '/assets/manga/liar_cn/minority_p012.webp',
      '/assets/manga/liar_cn/minority_p044.webp',
    ],
    cardImagePosition: 'object-top',
  },
  'liar-downsizing': {
    artworkUrl: '/assets/manga/vol/liar_game_v04.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v04.jpg',
      '/assets/manga/liar_cn/downsizing_p088.webp',
      '/assets/manga/liar_cn/downsizing_p082.webp',
      '/assets/manga/liar_cn/downsizing_p094.webp',
      '/assets/manga/liar_cn/downsizing_p100.webp',
      '/assets/manga/liar_cn/downsizing_p108.webp',
      '/assets/manga/liar_cn/downsizing_p118.webp',
    ],
    cardImagePosition: 'object-top',
  },
  'contraband-game': {
    artworkUrl: '/assets/manga/vol/liar_game_v05.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v05.jpg',
      '/assets/manga/liar_cn/contraband_p112.webp',
      '/assets/manga/liar_cn/contraband_p090.webp',
      '/assets/manga/liar_cn/contraband_p096.webp',
      '/assets/manga/liar_cn/contraband_p104.webp',
      '/assets/manga/liar_cn/contraband_p080.webp',
      '/assets/manga/liar_cn/contraband_p125.webp',
    ],
    cardImagePosition: 'object-top',
  },
  'seventeen-poker': {
    artworkUrl: '/assets/manga/vol/liar_game_v09.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v09.jpg',
      '/assets/manga/liar_cn/poker17_p120.webp',
      '/assets/manga/liar_cn/poker17_p128.webp',
      '/assets/manga/liar_cn/poker17_p105.webp',
      '/assets/manga/liar_cn/poker17_p112.webp',
    ],
    cardImagePosition: 'object-top',
  },
  'liar-russian-roulette': {
    artworkUrl: '/assets/manga/vol/liar_game_v08.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v08.jpg',
      '/assets/manga/liar_cn/roulette_p126.webp',
      '/assets/manga/liar_cn/roulette_p145.webp',
      '/assets/manga/liar_cn/roulette_p134.webp',
      '/assets/manga/liar_cn/roulette_p110.webp',
      '/assets/manga/liar_cn/roulette_p118.webp',
      '/assets/manga/liar_cn/roulette_p160.webp',
      '/assets/manga/extra_jp_en/liar_24shot_en.png',
    ],
    cardImagePosition: 'object-top',
  },
  'liar-pandemic': {
    artworkUrl: '/assets/manga/vol/liar_game_v11.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v11.jpg',
      '/assets/manga/liar_cn/pandemic_p138.webp',
      '/assets/manga/liar_cn/pandemic_p120.webp',
      '/assets/manga/liar_cn/pandemic_p130.webp',
      '/assets/manga/liar_cn/pandemic_p146.webp',
      '/assets/manga/liar_cn/pandemic_p155.webp',
      '/assets/manga/liar_cn/pandemic_p165.webp',
    ],
    cardImagePosition: 'object-top',
  },
  'musical-chairs': {
    artworkUrl: '/assets/manga/vol/liar_game_v14.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v14.jpg',
      '/assets/manga/liar_cn/chairs_p056.webp',
      '/assets/manga/liar_cn/chairs_p040.webp',
      '/assets/manga/liar_cn/chairs_p048.webp',
      '/assets/manga/liar_cn/chairs_p066.webp',
      '/assets/manga/liar_cn/chairs_p076.webp',
      '/assets/manga/liar_cn/chairs_p090.webp',
    ],
    cardImagePosition: 'object-top',
  },
  'liar-bid-poker': {
    artworkUrl: '/assets/manga/vol/liar_game_v17.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v17.jpg',
      '/assets/manga/liar_cn/bidpoker_p018.webp',
      '/assets/manga/liar_cn/bidpoker_p048.webp',
      '/assets/manga/liar_cn/bidpoker_p010.webp',
      '/assets/manga/liar_cn/bidpoker_p026.webp',
      '/assets/manga/liar_cn/bidpoker_p036.webp',
      '/assets/manga/liar_cn/bidpoker_p060.webp',
    ],
    cardImagePosition: 'object-top',
  },
  'liar-four-kingdoms': {
    artworkUrl: '/assets/manga/vol/liar_game_v18.jpg',
    galleryUrls: [
      '/assets/manga/vol/liar_game_v18.jpg',
      '/assets/manga/liar_en/kingdoms183_p15.png',
      '/assets/manga/liar_en/kingdoms184_p05.png',
      '/assets/manga/liar_en/kingdoms184_p13.png',
      '/assets/manga/liar_en/kingdoms182_p03.png',
      '/assets/manga/liar_en/kingdoms182_p07.png',
      '/assets/manga/liar_en/kingdoms182_p11.png',
      '/assets/manga/liar_en/kingdoms182_p15.png',
      '/assets/manga/liar_en/kingdoms183_p03.png',
      '/assets/manga/liar_en/kingdoms183_p07.png',
      '/assets/manga/liar_en/kingdoms183_p11.png',
      '/assets/manga/liar_en/kingdoms184_p09.png',
    ],
    cardImagePosition: 'object-top',
  },

  // ==================== 《赌博默示录》全 9 场 ====================
  'restricted-rps': {
    artworkUrl: '/assets/manga/vol/kaiji_p1_v01.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p1_v01.jpg',
      '/assets/manga/kaiji_en/rps_v1_p131.png',
      '/assets/manga/kaiji_en/rps_v1_p149.png',
      '/assets/manga/kaiji_en/rps_v1_p116.png',
    ],
    cardImagePosition: 'object-top',
  },
  'kaiji-steel-beam': {
    artworkUrl: '/assets/manga/vol/kaiji_p1_v06.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p1_v06.jpg',
      '/assets/manga/kaiji_steel_beam.jpg',
      '/assets/manga/kaiji_en/ecard_v7_p096.png',
      '/assets/manga/kaiji_en/ecard_v7_p139.png',
    ],
    cardImagePosition: 'object-top',
  },
  'e-card': {
    artworkUrl: '/assets/manga/vol/kaiji_p1_v09.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p1_v09.jpg',
      '/assets/manga/kaiji_en/rps10_p15.png',
      '/assets/manga/kaiji_en/rps10_p19.png',
      '/assets/manga/kaiji_en/rps10_p10.png',
      '/assets/manga/kaiji_en/rps10_p05.png',
      '/assets/manga/kaiji_en/tissue_v12_p056.png',
      '/assets/manga/kaiji_en/tissue_v12_p081.png',
    ],
    cardImagePosition: 'object-top',
  },
  'kaiji-tissue-box': {
    artworkUrl: '/assets/manga/vol/kaiji_p1_v13.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p1_v13.jpg',
      '/assets/manga/kaiji_tissue.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'kaiji-chinchirorin': {
    artworkUrl: '/assets/manga/vol/kaiji_p2_v01.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p2_v01.jpg',
      '/assets/manga/kaiji_en/chinchi_p011.png',
      '/assets/manga/kaiji_en/chinchi_p017.png',
      '/assets/manga/kaiji_en/chinchi_p005.png',
    ],
    cardImagePosition: 'object-top',
  },
  'the-bog-pachinko': {
    artworkUrl: '/assets/manga/vol/kaiji_p2_v06.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p2_v06.jpg',
      '/assets/manga/kaiji_en/bog_p005.png',
      '/assets/manga/kaiji_en/bog_p011.png',
      '/assets/manga/kaiji_en/bog_p017.png',
    ],
    cardImagePosition: 'object-top',
  },
  'minefield-mahjong-17-steps': {
    artworkUrl: '/assets/manga/vol/kaiji_p3_v01.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p3_v01.jpg',
      '/assets/manga/kaiji_17steps.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'kaiji-salvation': {
    artworkUrl: '/assets/manga/vol/kaiji_p4_v01.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p4_v01.jpg',
      '/assets/manga/kaiji_salvation.jpg',
    ],
    cardImagePosition: 'object-top',
  },
  'kaiji-one-poker': {
    artworkUrl: '/assets/manga/vol/kaiji_p5_v01.jpg',
    galleryUrls: [
      '/assets/manga/vol/kaiji_p5_v01.jpg',
      '/assets/manga/kaiji_one_poker.jpg',
    ],
    cardImagePosition: 'object-top',
  },

  // ==================== 《斗牌传说》全 7 场 ====================
  'akagi-chicken-run': {
    artworkUrl: '/assets/manga/vol/akagi_v01.jpg',
    galleryUrls: ['/assets/manga/vol/akagi_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'akagi-ryuzaki': {
    artworkUrl: '/assets/manga/vol/akagi_v01.jpg',
    galleryUrls: ['/assets/manga/vol/akagi_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'akagi-yagi': {
    artworkUrl: '/assets/manga/vol/akagi_v02.jpg',
    galleryUrls: ['/assets/manga/vol/akagi_v02.jpg'],
    cardImagePosition: 'object-top',
  },
  'akagi-ichikawa': {
    artworkUrl: '/assets/manga/vol/akagi_v03.jpg',
    galleryUrls: ['/assets/manga/vol/akagi_v03.jpg'],
    cardImagePosition: 'object-top',
  },
  'akagi-urabe': {
    artworkUrl: '/assets/manga/vol/akagi_v06.jpg',
    galleryUrls: ['/assets/manga/vol/akagi_v06.jpg'],
    cardImagePosition: 'object-top',
  },
  'akagi-hirayama': {
    artworkUrl: '/assets/manga/vol/akagi_v08.jpg',
    galleryUrls: ['/assets/manga/vol/akagi_v08.jpg'],
    cardImagePosition: 'object-top',
  },
  'akagi-washizu': {
    artworkUrl: '/assets/manga/vol/akagi_v09.jpg',
    galleryUrls: [
      '/assets/manga/vol/akagi_v09.jpg',
      '/assets/manga/akagi_washizu_2.jpg',
      '/assets/manga/akagi_washizu_3.jpg',
    ],
    cardImagePosition: 'object-top',
  },

  // ==================== 《狂赌之渊》全 12 场 ====================
  'kakegurui-vote-rps': {
    artworkUrl: '/assets/manga/vol/kakegurui_v01.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-double-concentration': {
    artworkUrl: '/assets/manga/vol/kakegurui_v01.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-life-or-death': {
    artworkUrl: '/assets/manga/vol/kakegurui_v02.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v02.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-indian-poker': {
    artworkUrl: '/assets/manga/vol/kakegurui_v03.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v03.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-esp-game': {
    artworkUrl: '/assets/manga/vol/kakegurui_v04.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v04.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-choice-poker': {
    artworkUrl: '/assets/manga/vol/kakegurui_v05.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v05.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-finger-guillotine': {
    artworkUrl: '/assets/manga/vol/kakegurui_v06.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v06.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-nim-type-zero': {
    artworkUrl: '/assets/manga/vol/kakegurui_v07.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v07.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-tower-of-doors': {
    artworkUrl: '/assets/manga/vol/kakegurui_v09.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v09.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-public-goods': {
    artworkUrl: '/assets/manga/vol/kakegurui_v10.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v10.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-war': {
    artworkUrl: '/assets/manga/vol/kakegurui_v11.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v11.jpg'],
    cardImagePosition: 'object-top',
  },
  'kakegurui-auction': {
    artworkUrl: '/assets/manga/vol/kakegurui_v12.jpg',
    galleryUrls: ['/assets/manga/vol/kakegurui_v12.jpg'],
    cardImagePosition: 'object-top',
  },

  // ==================== 《朋友游戏》全 10 场 ====================
  'tomodachi-kokkuri': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v01.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-badmouth-sugoroku': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v02.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v02.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-hide-and-seek': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v04.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v04.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-fake-game': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v06.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v06.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-sin-trial': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v07.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v07.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-prison-game': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v10.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v10.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-blackjack': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v12.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v12.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-all-bet': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v15.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v15.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-zombie-island': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v18.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v18.jpg'],
    cardImagePosition: 'object-top',
  },
  'tomodachi-snow-cabin': {
    artworkUrl: '/assets/manga/vol/tomodachi_game_v26.jpg',
    galleryUrls: ['/assets/manga/vol/tomodachi_game_v26.jpg'],
    cardImagePosition: 'object-top',
  },

  // ==================== 《弥留之国的爱丽丝》全 13 场 ====================
  'alice-3-clubs-dead-or-alive': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v01.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-5-spades-tag': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v02.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v02.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-7-hearts-wolf': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v03.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v03.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-4-clubs-distance': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v03.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v03.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-4-diamonds-lightbulb': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v04.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v04.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-6-diamonds-blackjack': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v05.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v05.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-10-hearts-witch-hunt': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v07.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v07.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-k-clubs-osmosis': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v11.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v11.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-j-hearts-solitary': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v12.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v12.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-j-diamonds-mahjong': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v13.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v13.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-k-diamonds-beauty-contest': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v15.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v15.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-k-spades-survival': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v17.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v17.jpg'],
    cardImagePosition: 'object-top',
  },
  'alice-q-hearts-croquet': {
    artworkUrl: '/assets/manga/vol/alice_in_borderland_v18.jpg',
    galleryUrls: ['/assets/manga/vol/alice_in_borderland_v18.jpg'],
    cardImagePosition: 'object-top',
  },

  // ==================== 《赌博霸王传 零》全 10 场 ====================
  'zero-ring-drop': {
    artworkUrl: '/assets/manga/vol/zero_p1_v01.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p1_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-jack-room': {
    artworkUrl: '/assets/manga/vol/zero_p1_v01.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p1_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-quarter-jump': {
    artworkUrl: '/assets/manga/vol/zero_p1_v02.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p1_v02.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-triangle-room': {
    artworkUrl: '/assets/manga/vol/zero_p1_v03.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p1_v03.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-anchor-room': {
    artworkUrl: '/assets/manga/vol/zero_p1_v05.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p1_v05.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-witch-mansion': {
    artworkUrl: '/assets/manga/vol/zero_p1_v07.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p1_v07.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-lost-ring': {
    artworkUrl: '/assets/manga/vol/zero_p1_v08.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p1_v08.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-morning-golf': {
    artworkUrl: '/assets/manga/vol/zero_p2_v01.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p2_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-100-poker': {
    artworkUrl: '/assets/manga/vol/zero_p2_v04.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p2_v04.jpg'],
    cardImagePosition: 'object-top',
  },
  'zero-beer-pour': {
    artworkUrl: '/assets/manga/vol/zero_p2_v08.jpg',
    galleryUrls: ['/assets/manga/vol/zero_p2_v08.jpg'],
    cardImagePosition: 'object-top',
  },

  // ==================== 《超智游戏 ONE OUTS》全 9 场 ====================
  'oneouts-street-game': {
    artworkUrl: '/assets/manga/vol/one_outs_v01.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'oneouts-contract': {
    artworkUrl: '/assets/manga/vol/one_outs_v02.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v02.jpg'],
    cardImagePosition: 'object-top',
  },
  'oneouts-takami-duel': {
    artworkUrl: '/assets/manga/vol/one_outs_v04.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v04.jpg'],
    cardImagePosition: 'object-top',
  },
  'oneouts-rain-delay': {
    artworkUrl: '/assets/manga/vol/one_outs_v06.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v06.jpg'],
    cardImagePosition: 'object-top',
  },
  'oneouts-substitute-trap': {
    artworkUrl: '/assets/manga/vol/one_outs_v08.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v08.jpg'],
    cardImagePosition: 'object-top',
  },
  'oneouts-sign-stealing': {
    artworkUrl: '/assets/manga/vol/one_outs_v10.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v10.jpg'],
    cardImagePosition: 'object-top',
  },
  'oneouts-johnson-steal': {
    artworkUrl: '/assets/manga/vol/one_outs_v14.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v14.jpg'],
    cardImagePosition: 'object-top',
  },
  'oneouts-bluemars-cheat': {
    artworkUrl: '/assets/manga/vol/one_outs_v16.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v16.jpg'],
    cardImagePosition: 'object-top',
  },
  'oneouts-ownership-finale': {
    artworkUrl: '/assets/manga/vol/one_outs_v19.jpg',
    galleryUrls: ['/assets/manga/vol/one_outs_v19.jpg'],
    cardImagePosition: 'object-top',
  },

  // ==================== 《恶魔游戏 ACMA:GAME》全 14 场 ====================
  'acma-true-or-false': {
    artworkUrl: '/assets/manga/vol/acma_game_v01.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v01.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-shadow-step': {
    artworkUrl: '/assets/manga/vol/acma_game_v02.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v02.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-five-one': {
    artworkUrl: '/assets/manga/vol/acma_game_v03.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v03.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-hundred-contest': {
    artworkUrl: '/assets/manga/vol/acma_game_v06.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v06.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-hide-and-see': {
    artworkUrl: '/assets/manga/vol/acma_game_v07.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v07.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-pour-to-limit': {
    artworkUrl: '/assets/manga/vol/acma_game_v08.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v08.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-judge-and-fire': {
    artworkUrl: '/assets/manga/vol/acma_game_v09.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v09.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-basket-fruits': {
    artworkUrl: '/assets/manga/vol/acma_game_v11.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v11.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-clay-dialogue': {
    artworkUrl: '/assets/manga/vol/acma_game_v13.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v13.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-shiritori-drawing': {
    artworkUrl: '/assets/manga/vol/acma_game_v15.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v15.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-mascot-hide-seek': {
    artworkUrl: '/assets/manga/vol/acma_game_v16.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v16.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-silent-staring': {
    artworkUrl: '/assets/manga/vol/acma_game_v17.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v17.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-five-spell-survival': {
    artworkUrl: '/assets/manga/vol/acma_game_v18.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v18.jpg'],
    cardImagePosition: 'object-top',
  },
  'acma-word-investigation': {
    artworkUrl: '/assets/manga/vol/acma_game_v21.jpg',
    galleryUrls: ['/assets/manga/vol/acma_game_v21.jpg'],
    cardImagePosition: 'object-top',
  },
};
