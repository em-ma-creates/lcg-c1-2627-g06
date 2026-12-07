// asset
let ss_player, ss_player_jump, ss_player_jump_still, ss_player_climb, ss_player_glide, ss_player_land, ss_player_idle, img_diary_icon, img_grotta;
let img_bg_3, img_bg_4, img_bg_3_evil, img_bg_4_evil, img_bg_5_evil;
let img_npc_normale, img_npc_visione;
let img_terreno_2, img_terreno_3, img_terreno_4, img_terreno_5, img_terreno_iniziale, img_terreno_lungo, img_terreno_medio, img_terreno_pilastro, img_cumulo_neve_porta;
let img_piattaforma_media, img_piattaforma_piccola, img_piano_cancello;
let img_piattaforma_terra, img_erba_alta, img_erba_bassa, img_erba_dietro_spuntoni, img_erba_davanti_spuntoni, img_spuntoni_asset, img_colonna;
let img_solaio_primo_piano, img_tetto_casa, img_parete_piano, img_parete_casa_alta, img_parete_mezza, img_cancello;
let img_scala_dx, img_scala_sx, img_neve, img_lampione_off, img_lampione_on, img_nuvola, img_oggetto, img_spuntoni, img_spuntoni_piccoli;
let img_gabbia_insetto, img_muro_occhi, img_occhio_chiuso, img_pupilla_grigia, img_pupilla_rossa, img_pupilla_gialla, img_pupilla_viola, img_pupilla_blu;

// layers di gioco
let layer_cielo_evil, layer_bg_5, layer_bg_4, layer_bg_3;
let layer_decorazioni, layer_mondo, layer_oggetti, layer_npc, layer_player;
let layer_terreno, layer_neve, layer_hud;

// oggetti di gioco e liste di riferimento
let player, player_jump, player_jump_still, player_climb, player_glide, player_land, player_idle, cancello, collider_cancello, sfondo_cielo_evil;
let gabbia_insetto, collider_gabbia_insetto, oggetto_insetto;
let diary_icon, diary_key_text, interact_prompt_text;
let lista_bg_normale = [], lista_bg_evil = [];
let lista_npc = [], lista_piattaforme = [], lista_scale = [], lista_neve = [];
let lista_lampioni = [], lista_nuvole = [], lista_oggetti = [], lista_pericoli = [];
let lista_occhi_puzzle = [];

// stati di gioco
let spawn_x = 180, spawn_y = 1270;
let stato_animazione = "idle";
let tipo_salto = "movimento", fase_salto_fermo = "";
let timer_atterraggio = 0, atterraggio_gia_partito = false;
let is_slowed = false, is_climbing = false, ha_chiave = false;
let visione_attuale = null, effetto_visione_bloccato = false, token_visione = 0;
let puzzle_occhi_risolto = false;

function preload(s) {
    // sfondo parallasse normale
    img_bg_3 = PP.assets.image.load(s, "assets/3.png");
    img_bg_4 = PP.assets.image.load(s, "assets/4.png");

    // sfondo parallasse evil visioni
    img_bg_3_evil = PP.assets.image.load(s, "assets/3evil.png");
    img_bg_4_evil = PP.assets.image.load(s, "assets/4evil.png");
    img_bg_5_evil = PP.assets.image.load(s, "assets/5evil.png");

    // grotta
    img_grotta = PP.assets.image.load(s, "assets/grotta.png");

    // pattern terreno alternati (300x558)
    img_terreno_2 = PP.assets.image.load(s, "assets/terreno222.png");
    img_terreno_3 = PP.assets.image.load(s, "assets/terreno333.png");
    img_terreno_4 = PP.assets.image.load(s, "assets/terreno444.png");
    img_terreno_5 = PP.assets.image.load(s, "assets/terreno555.png");

    // NPC placeholder
    img_npc_normale = PP.assets.image.load_color(s, "0x3498db", 80, 160);
    img_npc_visione = PP.assets.image.load_color(s, "0xe84393", 80, 160);

    // sprite goody e HUD
    ss_player = PP.assets.sprite.load_spritesheet(s, "assets/spritecorsa.png", 180, 180);
    ss_player_jump = PP.assets.sprite.load_spritesheet(s, "assets/spritesalto3.png", 180, 180);
    ss_player_jump_still = PP.assets.sprite.load_spritesheet(s, "assets/saltofermo3.png", 180, 180);
    ss_player_climb = PP.assets.sprite.load_spritesheet(s, "assets/spritescale3.png", 180, 180);
    ss_player_glide = PP.assets.sprite.load_spritesheet(s, "assets/planata3.png", 180, 180);
    ss_player_land = PP.assets.sprite.load_spritesheet(s, "assets/atterraggio3.png", 180, 180);
    ss_player_idle = PP.assets.sprite.load_spritesheet(s, "assets/idle.png", 180, 180);
    img_diary_icon = PP.assets.image.load_color(s, "0xf5f6fa", 40, 50);

    // asset piattaforme volanti + erba + spuntoni + colonna
    img_piattaforma_terra     = PP.assets.image.load(s, "assets/piattaforma terra.png");
    img_erba_alta             = PP.assets.image.load(s, "assets/erba-alta.png");
    img_erba_bassa            = PP.assets.image.load(s, "assets/erba passa.png");
    img_erba_dietro_spuntoni  = PP.assets.image.load(s, "assets/erba dietro.png");
    img_erba_davanti_spuntoni = PP.assets.image.load(s, "assets/erba davanti.png");
    img_spuntoni_asset        = PP.assets.image.load(s, "assets/spuntoni.png");
    img_colonna               = PP.assets.image.load(s, "assets/colonna.png");

    // placeholder puzzle gabbia & occhi doppia realtà
    img_gabbia_insetto = PP.assets.image.load_color(s, "0x576574", 84, 96);
    img_muro_occhi     = PP.assets.image.load_color(s, "0x3d3d3d", 440, 270);
    img_occhio_chiuso  = PP.assets.image.load_color(s, "0x1e272e", 76, 46);
    img_pupilla_grigia = PP.assets.image.load_color(s, "0x808e9b", 76, 46);
    img_pupilla_rossa  = PP.assets.image.load_color(s, "0xff3f34", 76, 46);
    img_pupilla_gialla = PP.assets.image.load_color(s, "0xffdd59", 76, 46);
    img_pupilla_viola  = PP.assets.image.load_color(s, "0xbe2edd", 76, 46);
    img_pupilla_blu    = PP.assets.image.load_color(s, "0x0fbcf9", 76, 46);

    // hitbox terreni (larghezze multipli di 300px) e strutture
    img_terreno_iniziale = PP.assets.image.load_color(s, "0x6c5ce7", 2100, 160); 
    img_terreno_medio = PP.assets.image.load_color(s, "0x6c5ce7", 900, 160);   
    img_terreno_lungo = PP.assets.image.load_color(s, "0x6c5ce7", 1800, 160);    
    img_cumulo_neve_porta = PP.assets.image.load_color(s, "0xdfe6e9", 320, 700); 
    img_terreno_pilastro = PP.assets.image.load_color(s, "0x6c5ce7", 360, 540);
    img_piattaforma_media = PP.assets.image.load_color(s, "0x6c5ce7", 340, 36);
    img_piattaforma_piccola = PP.assets.image.load_color(s, "0x6c5ce7", 220, 32);
    img_piano_cancello = PP.assets.image.load_color(s, "0x6c5ce7", 1066, 36);

    img_solaio_primo_piano = PP.assets.image.load_color(s, "0xa29bfe", 1196, 32);
    img_tetto_casa = PP.assets.image.load_color(s, "0xa29bfe", 1380, 32);
    img_parete_casa_alta = PP.assets.image.load_color(s, "0x576574", 32, 400);  // pareti casa alti 400px
    img_parete_piano = PP.assets.image.load_color(s, "0x576574", 32, 310);
    img_parete_mezza = PP.assets.image.load_color(s, "0x576574", 32, 70);
    img_cancello = PP.assets.image.load_color(s, "0xee5253", 32, 260);

    // elementi interattivi
    img_scala_dx = PP.assets.image.load(s, "assets/scale.png");
    img_scala_sx = PP.assets.image.load(s, "assets/scale.png");
    img_neve = PP.assets.image.load(s, "assets/neve.png");
    img_lampione_off = PP.assets.image.load(s, "assets/lampioneoff.png");
    img_lampione_on = PP.assets.image.load(s, "assets/lampioneon.png");
    img_nuvola = PP.assets.image.load_color(s, "0xdfe6e9", 240, 36);
    img_oggetto = PP.assets.image.load_color(s, "0xf1c40f", 36, 36);
    img_spuntoni = PP.assets.image.load_color(s, "0xff4757", 750, 40);
    img_spuntoni_piccoli = PP.assets.image.load_color(s, "0xff4757", 160, 32);
}

function create(s) {
    // reset liste e stati
    lista_bg_normale = []; lista_bg_evil = [];
    lista_npc = []; lista_piattaforme = []; lista_scale = []; lista_neve = [];
    lista_lampioni = []; lista_nuvole = []; lista_oggetti = []; lista_pericoli = [];
    lista_occhi_puzzle = [];
    spawn_x = 180; spawn_y = 1270;
    stato_animazione = "idle";
    tipo_salto = "movimento";
    fase_salto_fermo = "";
    timer_atterraggio = 0;
    atterraggio_gia_partito = false;
    is_slowed = false; is_climbing = false; ha_chiave = false;
    visione_attuale = null; effetto_visione_bloccato = false;
    puzzle_occhi_risolto = false;

    // creazione Layer ordinati per z-index (da -6 a 100)
    layer_cielo_evil = PP.layers.create(s); PP.layers.set_z_index(layer_cielo_evil, -6);
    layer_bg_5       = PP.layers.create(s); PP.layers.set_z_index(layer_bg_5, -5);
    layer_bg_4       = PP.layers.create(s); PP.layers.set_z_index(layer_bg_4, -4);
    layer_bg_3       = PP.layers.create(s); PP.layers.set_z_index(layer_bg_3, -3);
    layer_decorazioni= PP.layers.create(s); PP.layers.set_z_index(layer_decorazioni, 1);
    layer_mondo      = PP.layers.create(s); PP.layers.set_z_index(layer_mondo, 2);
    layer_oggetti    = PP.layers.create(s); PP.layers.set_z_index(layer_oggetti, 3);
    layer_npc        = PP.layers.create(s); PP.layers.set_z_index(layer_npc, 4);
    layer_player     = PP.layers.create(s); PP.layers.set_z_index(layer_player, 5);
    layer_terreno    = PP.layers.create(s); PP.layers.set_z_index(layer_terreno, 10);
    layer_neve       = PP.layers.create(s); PP.layers.set_z_index(layer_neve, 11);
    layer_hud        = PP.layers.create(s); PP.layers.set_z_index(layer_hud, 100);

    // sfondo cielo normale ("0xc2c2c2") e cielo evil ("0x2b1d2e")
    let sfondo_cielo_normale = PP.shapes.rectangle_add(s, 5700, 950, 11400, 1900, "0xc2c2c2", 1);
    PP.layers.add_to_layer(layer_cielo_evil, sfondo_cielo_normale);

    sfondo_cielo_evil = PP.shapes.rectangle_add(s, 5700, 950, 11400, 1900, "0x2b1d2e", 1);
    sfondo_cielo_evil.visibility.hidden = true;
    PP.layers.add_to_layer(layer_cielo_evil, sfondo_cielo_evil);

    // sfondo parallasse normale
    crea_fascia_parallasse(s, img_bg_4, 1345, 0.25, layer_bg_4, lista_bg_normale, false); // montagne
    crea_fascia_parallasse(s, img_bg_3, 1365, 0.45, layer_bg_3, lista_bg_normale, false); // alberi lontani

    // Sfondo parallasse evil
    crea_fascia_parallasse(s, img_bg_5_evil, 1180, 0.10, layer_bg_5, lista_bg_evil, true); // cielo evil
    crea_fascia_parallasse(s, img_bg_4_evil, 1345, 0.25, layer_bg_4, lista_bg_evil, true); // montagne evil
    crea_fascia_parallasse(s, img_bg_3_evil, 1365, 0.45, layer_bg_3, lista_bg_evil, true); // alberi evil

    if (PP.game_state.get_variable("diary_entries") == undefined) {
        PP.game_state.set_variable("diary_entries", []);
    }

    s.notification_text = PP.shapes.text_styled_add(s, 640, 110, "", 22, "Arial", "bold", "0xffffff", "0x2f3640", 0.5, 0.5);
    s.notification_text.tile_geometry.scroll_factor_x = 0;
    s.notification_text.tile_geometry.scroll_factor_y = 0;
    s.notification_text.visibility.hidden = true;
    PP.layers.add_to_layer(layer_hud, s.notification_text);

    PP.physics.set_world_bounds(s, 0, 0, 11400, 1900);
    PP.camera.set_bounds(s, 0, 0, 11400, 1700);

    const textures_terreno = [img_terreno_2, img_terreno_3];

    // casa iniziale
    crea_terreno_pattern(s, textures_terreno, img_terreno_iniziale, 1050, 7);

    // piano terra e primo piano
    crea_piattaforma(s, img_parete_casa_alta, 480, 760);      // parete sinistra primo piano
    crea_piattaforma(s, img_solaio_primo_piano, 1094, 960);    // solaio primo piano (Y=960 -> 400px netti dal terreno!)
    crea_piattaforma(s, img_parete_casa_alta, 1828, 760);      // parete destra primo piano
    crea_piattaforma(s, img_parete_casa_alta, 1828, 1160);     // parete destra piano terra (porta bloccata dalla neve fuori)

    // sottotetto sopra (pavimento a Y=560, soffitto a Y=160, finestra a destra)
    crea_piattaforma(s, img_parete_casa_alta, 480, 360);       // parete sinistra sottotetto
    crea_piattaforma(s, img_solaio_primo_piano, 1214, 560);    // pavimento sottotetto (buco scala a sinistra)
    crea_piattaforma(s, img_tetto_casa, 1154, 160);            // soffitto/tetto sottotetto
    crea_piattaforma(s, img_parete_mezza, 1828, 211);          // sopra finestra (arriva a Y=246)
    crea_piattaforma(s, img_parete_mezza, 1828, 509);          // sotto finestra (parte da Y=474 -> varco 228px)

    // scale
    crea_scala(s, img_scala_dx, 1752, 1093);
    crea_scala(s, img_scala_sx, 556, 693);

    crea_oggetto(s, 1150, 910, "Unguento", 1000);
    crea_npc(s, 1350, 944, img_npc_normale, img_npc_visione, "Unguento");

    // piattaforme fuori dalla prima casa
    crea_piattaforma(s, img_cumulo_neve_porta, 2004, 1010);    // top a Y=660
    crea_lampione(s, 2060, 660, 2060, 570, layer_decorazioni); // checkpoint sotterrato dal cumulo di neve fuori dalla casa
    crea_piattaforma_erbosa(s, 2540, 830, false, true);        // 1ª piattaforma: con colonne ed erba folta, senza spuntoni
    crea_piattaforma_erbosa(s, 2960, 990, true, true);         // 2ª piattaforma: con colonne, erba rada e spuntoni

    let col_3 = PP.assets.image.add(s, img_colonna, 3360, 1160, 0.5, 0);
    PP.layers.add_to_layer(layer_decorazioni, col_3);
    crea_piattaforma(s, img_piattaforma_piccola, 3360, 1150);  // 3ª piattaforma con 1 colonna centrale

    crea_terreno_pattern(s, textures_terreno, img_terreno_medio, 4020, 3);
    crea_neve(s, 3740, 1360);
    crea_lampione(s, 4180, 1210, 4180, 1270);

    // ponte (6 tile da 300px = 1800px)
    crea_piattaforma(s, img_piattaforma_piccola, 4930, 1356);
    crea_oggetto(s, 4930, 1305, "Trappola denti", 1500);
    crea_terreno_pattern(s, textures_terreno, img_terreno_lungo, 6290, 6);

    // puzzle Doppia Realtà (Gabbia Insetto + Muro dei 6 Occhi)
    crea_puzzle_occhi(s, 6560, 6080);
    crea_lampione(s, 6930, 1210, 6930, 1270);

    // cancello e parkour chiave (con sfondo grotta 1070x603)
    crea_decorazione(s, img_grotta, 8725, 1076, layer_decorazioni);
    crea_spuntoni(s, img_spuntoni, 7590, 1520);

    crea_piattaforma(s, img_piattaforma_media, 7410, 1250);
    crea_piattaforma(s, img_piattaforma_piccola, 7840, 1080);
    crea_piattaforma(s, img_piano_cancello, 8723, 1058);
    crea_piattaforma(s, img_parete_piano, 9240, 1213);
    crea_piattaforma(s, img_parete_piano, 9240, 1523);

    cancello = PP.assets.image.add(s, img_cancello, 8440, 910, 0.5, 0.5);
    PP.layers.add_to_layer(layer_mondo, cancello);
    PP.physics.add(s, cancello, PP.physics.type.STATIC);
    cancello.aperto = false;

    crea_lampione(s, 8770, 890, 8770, 950);

    crea_piattaforma(s, img_piattaforma_piccola, 7840, 1400);
    crea_piattaforma(s, img_piattaforma_piccola, 8220, 1360);
    crea_piattaforma(s, img_piattaforma_media, 8740, 1490);
    crea_piattaforma(s, img_piattaforma_piccola, 9134, 1350);
    crea_oggetto(s, 9134, 1300, "Chiave", 2500);

    // 5. Nuvole e vetta
    crea_nuvola(s, 9540, 888);
    crea_nuvola(s, 9940, 718);
    crea_piattaforma(s, img_piattaforma_media, 10420, 548);
    crea_oggetto(s, 10420, 495, "Mela", 3000);

    // giocatore e telecamera (bounce_y = 0 per evitare il rimbalzo quando atterra per non triggerare animazione)
    player = PP.assets.sprite.add(s, ss_player, spawn_x, spawn_y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_player, player);
    PP.physics.add(s, player, PP.physics.type.DYNAMIC);
    PP.physics.set_collision_rectangle(player, 64, 180, 58, 0);
    PP.physics.set_collide_world_bounds(player, true);
    PP.physics.set_bounce_y(player, 0);

    PP.assets.sprite.animation_add(player, "walk", 0, 11, 14, -1);
    PP.assets.sprite.animation_add(player, "idle", 0, 0, 1, 0);
    PP.assets.sprite.animation_play(player, "idle");

    // sprite per il salto in movimento (12 frame da 180x180, in loop -1 finché in aria)
    player_jump = PP.assets.sprite.add(s, ss_player_jump, spawn_x, spawn_y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_player, player_jump);
    player_jump.visibility.hidden = true;
    PP.assets.sprite.animation_add(player_jump, "jump", 0, 11, 11, -1);

    // sprite per il salto da ferma (3 fasi calibrate sulla velocità di salita)
    player_jump_still = PP.assets.sprite.add(s, ss_player_jump_still, spawn_x, spawn_y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_player, player_jump_still);
    player_jump_still.visibility.hidden = true;
    PP.assets.sprite.animation_add(player_jump_still, "jump_still_start", 0, 1, 16, 0);
    PP.assets.sprite.animation_add(player_jump_still, "jump_still_stretch", 2, 2, 1, 0);
    PP.assets.sprite.animation_add(player_jump_still, "jump_still_apex", 3, 3, 1, 0);

    // sprite per la planata (2 frame a 6 fps in loop)
    player_glide = PP.assets.sprite.add(s, ss_player_glide, spawn_x, spawn_y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_player, player_glide);
    player_glide.visibility.hidden = true;
    PP.assets.sprite.animation_add(player_glide, "glide", 0, 1, 6, -1);

    // sprite per l'atterraggio (4 frame a 8 fps senza loop)
    player_land = PP.assets.sprite.add(s, ss_player_land, spawn_x, spawn_y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_player, player_land);
    player_land.visibility.hidden = true;
    PP.assets.sprite.animation_add(player_land, "land", 0, 3, 8, 0);

    // sprite per la scala (8 frame a 10 fps in loop, più un frame fermo per quando non si sale/scende)
    player_climb = PP.assets.sprite.add(s, ss_player_climb, spawn_x, spawn_y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_player, player_climb);
    player_climb.visibility.hidden = true;
    PP.assets.sprite.animation_add(player_climb, "climb", 0, 7, 10, -1);
    PP.assets.sprite.animation_add(player_climb, "climb_idle", 0, 0, 1, 0);

    // sprite per idle (2 frame da 180x180 a 2 fps in loop)
    player_idle = PP.assets.sprite.add(s, ss_player_idle, spawn_x, spawn_y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_player, player_idle);
    PP.assets.sprite.animation_add(player_idle, "idle", 0, 1, 2, -1);
    PP.assets.sprite.animation_play(player_idle, "idle");

    // All'avvio partiamo in idle, quindi nascondiamo lo sprite di camminata
    player.visibility.hidden = true;

    PP.camera.start_follow(s, player, 0, 60);
    PP.camera.set_deadzone(s, 10, 10);

    // collisioni (oggetti e lampioni gestiti senza corpo solido in update)
    for (let p of lista_piattaforme) PP.physics.add_collider(s, player, p);
    collider_cancello = PP.physics.add_collider(s, player, cancello);
    collider_gabbia_insetto = PP.physics.add_collider(s, player, gabbia_insetto);
    for (let nuv of lista_nuvole) {
        nuv.collider = PP.physics.add_collider_f(s, player, nuv, tocca_nuvola);
    }
    for (let sp of lista_pericoli) PP.physics.add_overlap_f(s, player, sp, respawn_player);

    // HUD Diario (fissato allo schermo con scroll_factor = 0)
    diary_icon = PP.assets.image.add(s, img_diary_icon, 50, 50, 0.5, 0.5);
    diary_icon.tile_geometry.scroll_factor_x = 0;
    diary_icon.tile_geometry.scroll_factor_y = 0;
    PP.layers.add_to_layer(layer_hud, diary_icon);

    diary_key_text = PP.shapes.text_styled_add(s, 70, 70, " D ", 16, "Arial", "bold", "0xffffff", "0x2f3640", 0.5, 0.5);
    diary_key_text.tile_geometry.scroll_factor_x = 0;
    diary_key_text.tile_geometry.scroll_factor_y = 0;
    PP.layers.add_to_layer(layer_hud, diary_key_text);

    // prompt interazione contestuale (tasto E)
    interact_prompt_text = PP.shapes.text_styled_add(s, 0, 0, "", 16, "Arial", "bold", "0xffffff", "0x2f3640", 0.5, 0.5);
    interact_prompt_text.visibility.hidden = true;
    PP.layers.add_to_layer(layer_hud, interact_prompt_text);
}

function update(s) {
    if (PP.interactive.kb.is_key_just_down(s, PP.key_codes.D)) PP.scenes.start_overlay("DiaryScene");
    if (player.geometry.y > 1750) respawn_player(s);

    const px = player.geometry.x, py = player.geometry.y;
    const tempo = PP.timers.get_time(s);

    // effetto lampeggio nuvole prima di scomparire
    for (let nuv of lista_nuvole) {
        if (nuv.sta_scomparendo && !nuv.visibility.hidden) {
            nuv.visibility.alpha = 0.6 + 0.4 * Math.sin(tempo / 35);
        }
    }

    const up = PP.interactive.kb.is_key_down(s, PP.key_codes.UP);
    const down = PP.interactive.kb.is_key_down(s, PP.key_codes.DOWN);
    const left = PP.interactive.kb.is_key_down(s, PP.key_codes.LEFT);
    const right = PP.interactive.kb.is_key_down(s, PP.key_codes.RIGHT);
    const interact = PP.interactive.kb.is_key_just_down(s, PP.key_codes.E);

    // scale
    let vicino_scala = lista_scale.some(sc => Math.abs(px - sc.geometry.x) < 42 && Math.abs(py - sc.geometry.y) < 272);
    if (vicino_scala && (up || down)) is_climbing = true;
    else if (!vicino_scala) is_climbing = false;

    // neve
    let tocca_neve = lista_neve.some(n =>
        px + 32 > n.geometry.x - 260 && px - 32 < n.geometry.x + 260 &&
        py + 90 > n.geometry.y - 16 && py - 90 < n.geometry.y + 16
    );
    if (tocca_neve) is_slowed = true;
    else if (PP.physics.is_on_ground(player)) is_slowed = false;

    // movimento orizzontale
    let speed = is_slowed ? 95 : 280;
    let jumpPower = is_slowed ? -360 : -580;

    if (left || right) {
        PP.physics.set_velocity_x(player, left ? -speed : speed);
        player.geometry.flip_x = left;
    } else {
        PP.physics.set_velocity_x(player, 0);
    }

    // movimento verticale (scale, salto, planata, atterraggio)
    let appena_saltato = false;
    if (is_climbing) {
        PP.physics.set_allow_gravity(player, false);
        PP.physics.set_velocity_y(player, up ? -230 : (down ? 230 : 0));
        tipo_salto = "movimento";
    } else {
        PP.physics.set_allow_gravity(player, true);
        if (up && PP.physics.is_on_ground(player)) {
            PP.physics.set_velocity_y(player, jumpPower);
            appena_saltato = true;
            timer_atterraggio = 0;
            atterraggio_gia_partito = false;
            fase_salto_fermo = "";
            tipo_salto = (left || right) ? "movimento" : "fermo";
        }
        if (up && PP.physics.get_velocity_y(player) > 120) PP.physics.set_velocity_y(player, 120);
    }

    // gestione animazioni in base a stato fisico e input
    let vel_y = PP.physics.get_velocity_y(player);
    let in_aria = !PP.physics.is_on_ground(player) || appena_saltato;
    let dist_suolo = distanza_dal_suolo(px, py);

    if (in_aria && !appena_saltato && stato_animazione !== "jump" && stato_animazione !== "jump_still" && stato_animazione !== "glide" && stato_animazione !== "land") {
        tipo_salto = "movimento";
    }

    if (dist_suolo > 85 || is_climbing) {
        atterraggio_gia_partito = false;
    }

    if (in_aria && !is_climbing && !appena_saltato && vel_y > 20 && dist_suolo < 55 && !atterraggio_gia_partito) {
        atterraggio_gia_partito = true;
        timer_atterraggio = tempo + 420;
    }

    let sta_atterrando = !is_climbing && !appena_saltato && tempo < timer_atterraggio && (!left && !right || in_aria);
    let sta_planando = in_aria && !is_climbing && !appena_saltato && up && vel_y > 0;

    let nuova_anim = "idle";
    if (is_climbing) {
        nuova_anim = (up || down) ? "climb" : "climb_idle";
    } else if (sta_atterrando) {
        nuova_anim = "land";
    } else if (sta_planando) {
        nuova_anim = "glide";
    } else if (in_aria) {
        nuova_anim = (tipo_salto === "fermo") ? "jump_still" : "jump";
    } else if (left || right) {
        nuova_anim = "walk";
    }

    if (stato_animazione !== nuova_anim) {
        player.visibility.hidden = true;
        player_jump.visibility.hidden = true;
        player_jump_still.visibility.hidden = true;
        player_glide.visibility.hidden = true;
        player_land.visibility.hidden = true;
        player_climb.visibility.hidden = true;
        player_idle.visibility.hidden = true;
        fase_salto_fermo = "";

        if (nuova_anim === "climb" || nuova_anim === "climb_idle") {
            player_climb.visibility.hidden = false;
            PP.assets.sprite.animation_play(player_climb, nuova_anim);
        } else if (nuova_anim === "land") {
            player_land.visibility.hidden = false;
            PP.assets.sprite.animation_play(player_land, "land");
        } else if (nuova_anim === "glide") {
            player_glide.visibility.hidden = false;
            PP.assets.sprite.animation_play(player_glide, "glide");
        } else if (nuova_anim === "jump_still") {
            player_jump_still.visibility.hidden = false;
        } else if (nuova_anim === "jump") {
            player_jump.visibility.hidden = false;
            PP.assets.sprite.animation_play(player_jump, "jump");
        } else if (nuova_anim === "walk") {
            player.visibility.hidden = false;
            PP.assets.sprite.animation_play(player, "walk");
        } else if (nuova_anim === "idle") {
            player_idle.visibility.hidden = false;
            PP.assets.sprite.animation_play(player_idle, "idle");
        }
        stato_animazione = nuova_anim;
    }

    if (stato_animazione === "jump_still") {
        let nuova_fase = "jump_still_apex";
        if (vel_y < -410) {
            nuova_fase = "jump_still_start";
        } else if (vel_y < -90) {
            nuova_fase = "jump_still_stretch";
        }

        if (fase_salto_fermo !== nuova_fase) {
            PP.assets.sprite.animation_play(player_jump_still, nuova_fase);
            fase_salto_fermo = nuova_fase;
        }
    }

    // sincronizza posizione e direzione di tutti gli sprite con goody
    player_jump.geometry.x = player.geometry.x;
    player_jump.geometry.y = player.geometry.y;
    player_jump.geometry.flip_x = player.geometry.flip_x;

    player_jump_still.geometry.x = player.geometry.x;
    player_jump_still.geometry.y = player.geometry.y;
    player_jump_still.geometry.flip_x = player.geometry.flip_x;

    player_glide.geometry.x = player.geometry.x;
    player_glide.geometry.y = player.geometry.y;
    player_glide.geometry.flip_x = player.geometry.flip_x;

    player_land.geometry.x = player.geometry.x;
    player_land.geometry.y = player.geometry.y;
    player_land.geometry.flip_x = player.geometry.flip_x;

    player_climb.geometry.x = player.geometry.x;
    player_climb.geometry.y = player.geometry.y;
    player_climb.geometry.flip_x = player.geometry.flip_x;

    player_idle.geometry.x = player.geometry.x;
    player_idle.geometry.y = player.geometry.y;
    player_idle.geometry.flip_x = player.geometry.flip_x;

    // contatto con checkpoint (senza hitbox solida)
    for (let lamp of lista_lampioni) {
        if (!lamp.attivato && Math.abs(px - lamp.geometry.x) < 65 && Math.abs(py - lamp.geometry.y) < 120) {
            attiva_checkpoint(s, player, lamp);
        }
    }

    // contatto, aura e visioni vicino agli oggetti (senza hitbox solida)
    let obj_vicino = null;
    for (let obj of lista_oggetti) {
        if (obj.is_collected) continue;

        obj.aura.visibility.alpha = 0.275 + 0.175 * Math.sin(tempo / 250);

        let dx = Math.abs(px - obj.geometry.x);
        let dy = Math.abs(py - obj.geometry.y);
        let dist = Math.hypot(dx, dy);
        let raggio_aura = obj.raggio_aura || 150;

        if (!obj.in_gabbia && dx < 50 && dy < 105) {
            raccogli_oggetto(s, player, obj);
        } else if (dist < raggio_aura) {
            obj_vicino = obj;
        }
    }

    if (!effetto_visione_bloccato) {
        imposta_visione(s, obj_vicino ? obj_vicino.nome_diario : null);
    }

    // interazione con tasto E (cancello, NPC, gabbia e occhi del puzzle)
    let npc_vicino = lista_npc.find(npc =>
        Math.abs(px - npc.normale.geometry.x) < 95 && Math.abs(py - (npc.normale.geometry.y - 80)) < 110
    );
    let vicino_cancello = !cancello.aperto && Math.abs(px - cancello.geometry.x) < 95 && Math.abs(py - cancello.geometry.y) < 140;
    let vicino_gabbia = !puzzle_occhi_risolto && Math.abs(px - gabbia_insetto.geometry.x) < 105 && Math.abs(py - gabbia_insetto.geometry.y) < 130;
    let occhio_vicino = !puzzle_occhi_risolto ? lista_occhi_puzzle.find(oc =>
        Math.abs(px - oc.x) < 55 && Math.abs(py - 1270) < 130
    ) : null;

    if (npc_vicino) {
        interact_prompt_text.geometry.x = npc_vicino.normale.geometry.x;
        interact_prompt_text.geometry.y = npc_vicino.normale.geometry.y - 185;
        PP.shapes.text_change(interact_prompt_text, " [ E ] Parla ");
        interact_prompt_text.visibility.hidden = false;

        if (interact) {
            interagisci_npc(s, npc_vicino);
        }
    } else if (occhio_vicino) {
        const nomi_colori = ["Grigio", "Rosso", "Giallo", "Viola", "Blu"];
        let prossimo_colore = nomi_colori[(occhio_vicino.stato_attuale + 1) % nomi_colori.length];
        interact_prompt_text.geometry.x = occhio_vicino.x;
        interact_prompt_text.geometry.y = 1045;
        PP.shapes.text_change(interact_prompt_text, " [ E ] Pupilla: " + prossimo_colore + " ");
        interact_prompt_text.visibility.hidden = false;

        if (interact) {
            cambia_colore_occhio(s, occhio_vicino);
        }
    } else if (vicino_gabbia) {
        interact_prompt_text.geometry.x = gabbia_insetto.geometry.x;
        interact_prompt_text.geometry.y = gabbia_insetto.geometry.y - 85;
        PP.shapes.text_change(interact_prompt_text, " Gabbia sigillata dagli occhi ");
        interact_prompt_text.visibility.hidden = false;

        if (interact) {
            mostra_notifica(s, "La gabbia reagisce agli occhi incisi sul muro...");
        }
    } else if (vicino_cancello) {
        interact_prompt_text.geometry.x = cancello.geometry.x;
        interact_prompt_text.geometry.y = cancello.geometry.y - 160;
        PP.shapes.text_change(interact_prompt_text, ha_chiave ? " [ E ] Usa chiave " : " Serve una chiave.");
        interact_prompt_text.visibility.hidden = false;

        if (interact) {
            if (ha_chiave) {
                cancello.aperto = true;
                cancello.visibility.hidden = true;
                if (collider_cancello) {
                    PP.physics.remove_collider_or_overlap(s, collider_cancello);
                    collider_cancello = null;
                }
                interact_prompt_text.visibility.hidden = true;
                mostra_notifica(s, "Ho aperto il cancello!");
            } else {
                mostra_notifica(s, "Il cancello è chiuso a chiave.");
            }
        }
    } else {
        interact_prompt_text.visibility.hidden = true;
    }
}

// funzioni di supporto
function distanza_dal_suolo(px, py) {
    let piedi_y = py + 90;
    let dist_min = 9999;

    for (let p of lista_piattaforme) {
        let half_w = p.geometry.display_width / 2;
        let top_y = p.geometry.y - p.geometry.display_height / 2;
        if (px + 28 > p.geometry.x - half_w && px - 28 < p.geometry.x + half_w && top_y >= piedi_y - 10) {
            let d = top_y - piedi_y;
            if (d < dist_min) dist_min = d;
        }
    }

    for (let nuv of lista_nuvole) {
        if (nuv.visibility.hidden) continue;
        let half_w = nuv.geometry.display_width / 2;
        let top_y = nuv.geometry.y - nuv.geometry.display_height / 2;
        if (px + 28 > nuv.geometry.x - half_w && px - 28 < nuv.geometry.x + half_w && top_y >= piedi_y - 10) {
            let d = top_y - piedi_y;
            if (d < dist_min) dist_min = d;
        }
    }

    return dist_min;
}

function crea_fascia_parallasse(s, img, y_base, scroll_x, layer, lista_destinazione, nascosto) {
    let larghezza_tile = 1152;
    let num_tiles = Math.ceil(11400 / larghezza_tile) + 2;

    for (let i = -1; i < num_tiles; i++) {
        let tile = PP.assets.image.add(s, img, i * larghezza_tile, y_base, 0, 1);
        tile.tile_geometry.scroll_factor_x = scroll_x;
        tile.tile_geometry.scroll_factor_y = 1;
        tile.visibility.hidden = nascosto;
        PP.layers.add_to_layer(layer, tile);
        lista_destinazione.push(tile);
    }
}

function crea_decorazione(s, img, x, y, layer = layer_decorazioni) {
    let dec = PP.assets.image.add(s, img, x, y, 0.5, 0);
    PP.layers.add_to_layer(layer, dec);
    return dec;
}

function crea_terreno_pattern(s, lista_img, img_hitbox, x, num_tiles) {
    let p = PP.assets.image.add(s, img_hitbox, x, 1440, 0.5, 0.5);
    p.visibility.hidden = true;
    PP.physics.add(s, p, PP.physics.type.STATIC);
    lista_piattaforme.push(p);

    let larghezza_tile = 300;
    let start_x = x - (num_tiles * larghezza_tile) / 2 + larghezza_tile / 2;

    for (let i = 0; i < num_tiles; i++) {
        let img_scelta = lista_img[i % lista_img.length];
        let tile = PP.assets.image.add(s, img_scelta, start_x + i * larghezza_tile, 1342, 0.5, 0);
        PP.layers.add_to_layer(layer_terreno, tile);
    }

    return p;
}

function crea_piattaforma(s, img, x, y) {
    let p = PP.assets.image.add(s, img, x, y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_mondo, p);
    PP.physics.add(s, p, PP.physics.type.STATIC);
    lista_piattaforme.push(p);
    return p;
}

function crea_piattaforma_erbosa(s, x, top_y, con_spuntoni = true, con_colonne = true) {
    if (con_colonne) {
        let col_sx = PP.assets.image.add(s, img_colonna, x - 85, top_y + 75, 0.5, 0);
        PP.layers.add_to_layer(layer_decorazioni, col_sx);

        let col_dx = PP.assets.image.add(s, img_colonna, x + 85, top_y + 75, 0.5, 0);
        PP.layers.add_to_layer(layer_decorazioni, col_dx);
    }

    if (con_spuntoni) {
        let sp = PP.assets.image.add(s, img_spuntoni_asset, x, top_y + 18, 0.5, 1);
        PP.layers.add_to_layer(layer_decorazioni, sp);
        PP.physics.add(s, sp, PP.physics.type.STATIC);
        PP.physics.set_collision_rectangle(sp, 180, 62, 10, 0);
        lista_pericoli.push(sp);
    }

    let tex_erba_dietro  = con_spuntoni ? img_erba_dietro_spuntoni  : img_erba_alta;
    let tex_erba_davanti = con_spuntoni ? img_erba_davanti_spuntoni : img_erba_bassa;
    let offset_dietro    = con_spuntoni ? 18 : 55;

    let erba_dietro = PP.assets.image.add(s, tex_erba_dietro, x, top_y + offset_dietro, 0.5, 1);
    PP.layers.add_to_layer(layer_decorazioni, erba_dietro);

    let erba_davanti = PP.assets.image.add(s, tex_erba_davanti, x, top_y + 18, 0.5, 1);
    PP.layers.add_to_layer(layer_decorazioni, erba_davanti);

    let p = PP.assets.image.add(s, img_piattaforma_terra, x, top_y, 0.5, 0);
    PP.layers.add_to_layer(layer_mondo, p);
    PP.physics.add(s, p, PP.physics.type.STATIC);
    lista_piattaforme.push(p);

    return p;
}

function crea_puzzle_occhi(s, x_gabbia, x_muro) {
    // 1. Oggetto Insetto intrappolato nella gabbia (attiva la visione evil a 185px di distanza)
    oggetto_insetto = crea_oggetto(s, x_gabbia, 1315, "Insetto", 2000);
    oggetto_insetto.in_gabbia = true;
    oggetto_insetto.raggio_aura = 185;

    gabbia_insetto = PP.assets.image.add(s, img_gabbia_insetto, x_gabbia, 1312, 0.5, 0.5);
    gabbia_insetto.visibility.alpha = 0.72;
    PP.layers.add_to_layer(layer_mondo, gabbia_insetto);
    PP.physics.add(s, gabbia_insetto, PP.physics.type.STATIC);

    // 2. Parete rovine del tempio con i 6 occhi (3 sopra = indizio nella visione evil, 3 sotto = interattivi)
    let muro = PP.assets.image.add(s, img_muro_occhi, x_muro, 1360, 0.5, 1);
    PP.layers.add_to_layer(layer_decorazioni, muro);

    // 0: Grigio, 1: Rosso, 2: Giallo, 3: Viola, 4: Blu
    const img_colori = [img_pupilla_grigia, img_pupilla_rossa, img_pupilla_gialla, img_pupilla_viola, img_pupilla_blu];
    const sequenza_target = [1, 2, 3]; // Ordine da ricordare: Rosso -> Giallo -> Viola
    const posizioni_x = [x_muro - 135, x_muro, x_muro + 135];

    for (let i = 0; i < 3; i++) {
        let ox = posizioni_x[i];

        // Occhio superiore (chiuso nel mondo normale, si apre nella visione evil mostrando il target)
        let occhio_sopra_chiuso = PP.assets.image.add(s, img_occhio_chiuso, ox, 1150, 0.5, 0.5);
        PP.layers.add_to_layer(layer_decorazioni, occhio_sopra_chiuso);

        let occhio_sopra_aperto = PP.assets.image.add(s, img_colori[sequenza_target[i]], ox, 1150, 0.5, 0.5);
        occhio_sopra_aperto.visibility.hidden = true;
        PP.layers.add_to_layer(layer_decorazioni, occhio_sopra_aperto);

        // Occhio inferiore (sempre aperto, parte grigio e cambia colore premendo E)
        let sprites_sotto = [];
        for (let c = 0; c < img_colori.length; c++) {
            let sp_col = PP.assets.image.add(s, img_colori[c], ox, 1255, 0.5, 0.5);
            sp_col.visibility.hidden = (c !== 0);
            PP.layers.add_to_layer(layer_decorazioni, sp_col);
            sprites_sotto.push(sp_col);
        }

        lista_occhi_puzzle.push({
            x: ox,
            sopra_chiuso: occhio_sopra_chiuso,
            sopra_aperto: occhio_sopra_aperto,
            sprites_sotto: sprites_sotto,
            stato_attuale: 0,
            target: sequenza_target[i]
        });
    }
}

function cambia_colore_occhio(scene, occhio) {
    if (puzzle_occhi_risolto) return;

    occhio.sprites_sotto[occhio.stato_attuale].visibility.hidden = true;
    occhio.stato_attuale = (occhio.stato_attuale + 1) % occhio.sprites_sotto.length;
    occhio.sprites_sotto[occhio.stato_attuale].visibility.hidden = false;

    // Controlla se tutti e 3 gli occhi sotto corrispondono all'ordine mostrato dagli occhi sopra
    let tutti_giusti = lista_occhi_puzzle.every(oc => oc.stato_attuale === oc.target);
    if (tutti_giusti) {
        puzzle_occhi_risolto = true;
        gabbia_insetto.visibility.hidden = true;
        if (collider_gabbia_insetto) {
            PP.physics.remove_collider_or_overlap(scene, collider_gabbia_insetto);
            collider_gabbia_insetto = null;
        }
        oggetto_insetto.in_gabbia = false;
        oggetto_insetto.raggio_aura = 150;
        interact_prompt_text.visibility.hidden = true;

        // Lascia aperti anche gli occhi sopra come conferma visiva di risoluzione
        for (let oc of lista_occhi_puzzle) {
            oc.sopra_chiuso.visibility.hidden = true;
            oc.sopra_aperto.visibility.hidden = false;
        }

        mostra_notifica(scene, "Gli occhi si placano... la gabbia si è aperta!");
    }
}

function crea_scala(s, img, x, y) {
    let sc = PP.assets.image.add(s, img, x, y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_decorazioni, sc);
    lista_scale.push(sc);
    return sc;
}

function crea_neve(s, x, y) {
    let n = PP.assets.image.add(s, img_neve, x, y, 0.5, 1);
    PP.layers.add_to_layer(layer_neve, n);
    lista_neve.push(n);
    return n;
}

function crea_spuntoni(s, img, x, y) {
    let sp = PP.assets.image.add(s, img, x, y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_mondo, sp);
    PP.physics.add(s, sp, PP.physics.type.STATIC);
    lista_pericoli.push(sp);
    return sp;
}

function crea_lampione(s, x, y, resp_x, resp_y, layer = layer_mondo) {
    let l = PP.assets.image.add(s, img_lampione_off, x, y, 0.5, 0.5);
    PP.layers.add_to_layer(layer, l);

    let l_on = PP.assets.image.add(s, img_lampione_on, x, y, 0.5, 0.5);
    PP.layers.add_to_layer(layer, l_on);
    l_on.visibility.hidden = true;

    l.lampione_acceso = l_on;
    l.respawn_x = resp_x;
    l.respawn_y = resp_y;
    l.attivato = false;
    lista_lampioni.push(l);
    return l;
}

function crea_nuvola(s, x, y) {
    let nuv = PP.assets.image.add(s, img_nuvola, x, y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_mondo, nuv);
    PP.physics.add(s, nuv, PP.physics.type.STATIC);
    nuv.sta_scomparendo = false;
    lista_nuvole.push(nuv);
    return nuv;
}

function crea_oggetto(s, x, y, nome_diario, durata_visione = 1500) {
    let aura = PP.shapes.rectangle_add(s, x, y, 56, 56, "0xf1c40f", 0.45);
    PP.layers.add_to_layer(layer_mondo, aura);

    let obj = PP.assets.image.add(s, img_oggetto, x, y, 0.5, 0.5);
    PP.layers.add_to_layer(layer_oggetti, obj);
    obj.is_collected = false;
    obj.aura = aura;
    obj.nome_diario = nome_diario;
    obj.durata_visione = durata_visione;
    lista_oggetti.push(obj);
    return obj;
}

function crea_npc(s, x, y, img_normale, img_alterata, id_oggetto_collegato) {
    let npc_norm = PP.assets.image.add(s, img_normale, x, y, 0.5, 1);
    PP.layers.add_to_layer(layer_npc, npc_norm);
    let npc_alt = PP.assets.image.add(s, img_alterata, x, y, 0.5, 1);
    PP.layers.add_to_layer(layer_npc, npc_alt);
    npc_alt.visibility.hidden = true;

    let npc = { normale: npc_norm, alterato: npc_alt, oggetto_collegato: id_oggetto_collegato };
    lista_npc.push(npc);
    return npc;
}

// eventi di gioco
function interagisci_npc(scene, npc) {
    let is_alterato = !npc.alterato.visibility.hidden;
    if (is_alterato) {
        mostra_notifica(scene, "??? : ...");
    } else {
        mostra_notifica(scene, " salve Cerco la Conoscenza");
    }
}

function imposta_visione(scene, nome_oggetto) {
    if (visione_attuale === nome_oggetto) return;
    visione_attuale = nome_oggetto;

    let is_evil = (nome_oggetto !== null);

    // scambia il parallasse normale con quello evil
    for (let tile of lista_bg_normale) tile.visibility.hidden = is_evil;
    for (let tile of lista_bg_evil) tile.visibility.hidden = !is_evil;

    // mostra/nasconde il cielo evil
    sfondo_cielo_evil.visibility.hidden = !is_evil;

    // trasforma gli NPC
    for (let npc of lista_npc) {
        let trasformato = is_evil && (npc.oggetto_collegato === nome_oggetto || npc.oggetto_collegato === "TUTTI");
        npc.normale.visibility.hidden = trasformato;
        npc.alterato.visibility.hidden = !trasformato;
    }

    // apre gli occhi superiori del puzzle nella visione evil (finché il puzzle non è risolto)
    if (!puzzle_occhi_risolto) {
        let occhi_aperti = is_evil && (nome_oggetto === "Insetto");
        for (let oc of lista_occhi_puzzle) {
            oc.sopra_chiuso.visibility.hidden = occhi_aperti;
            oc.sopra_aperto.visibility.hidden = !occhi_aperti;
        }
    }
}

function attiva_checkpoint(scene, p, lampione) {
    if (lampione.attivato) return;
    lampione.attivato = true;
    spawn_x = lampione.respawn_x;
    spawn_y = lampione.respawn_y;
    lampione.visibility.hidden = true;
    lampione.lampione_acceso.visibility.hidden = false;
}

function tocca_nuvola(scene, p, nuvola) {
    if (nuvola.sta_scomparendo || !PP.physics.is_on_ground(p)) return;
    nuvola.sta_scomparendo = true;

    PP.timers.add_timer(scene, 1200, function(sc) {
        nuvola.visibility.hidden = true;
        if (nuvola.collider) {
            PP.physics.remove_collider_or_overlap(sc, nuvola.collider);
            nuvola.collider = null;
        }

        PP.timers.add_timer(sc, 3000, function(sc2) {
            nuvola.visibility.hidden = false;
            nuvola.visibility.alpha = 1;
            nuvola.collider = PP.physics.add_collider_f(sc2, player, nuvola, tocca_nuvola);
            nuvola.sta_scomparendo = false;
        }, false);
    }, false);
}

function raccogli_oggetto(scene, p, obj) {
    if (obj.is_collected) return;
    obj.is_collected = true;

    PP.shapes.destroy(obj.aura);
    PP.assets.destroy(obj);

    let entries = PP.game_state.get_variable("diary_entries") || [];
    PP.game_state.set_variable("diary_entries", [...entries, obj.nome_diario]);

    if (obj.nome_diario === "Chiave") {
        ha_chiave = true;
        mostra_notifica(scene, "Ho trovato la chiave! Ora posso aprire il cancello.");
    } else {
        mostra_notifica(scene, "Forse dovrei scrivere qualcosa sul mio diario...");
    }

    effetto_visione_bloccato = true;
    imposta_visione(scene, obj.nome_diario);
    let mio_token = ++token_visione;

    PP.timers.add_timer(scene, obj.durata_visione, function() {
        if (mio_token === token_visione) {
            effetto_visione_bloccato = false;
            imposta_visione(scene, null);
        }
    }, false);
}

function respawn_player(scene) {
    let safe_y = spawn_y - 20;

    player.geometry.x = spawn_x;
    player.geometry.y = safe_y;

    PP.physics.set_velocity_x(player, 0);
    PP.physics.set_velocity_y(player, 0);
    tipo_salto = "movimento";
    fase_salto_fermo = "";
    timer_atterraggio = 0;
    atterraggio_gia_partito = false;
    is_slowed = false;
    is_climbing = false;
    PP.physics.set_allow_gravity(player, true);
}

function mostra_notifica(scene, messaggio) {
    PP.shapes.text_change(scene.notification_text, messaggio);
    scene.notification_text.visibility.hidden = false;
    PP.timers.add_timer(scene, 3000, function(sc) {
        sc.notification_text.visibility.hidden = true;
    }, false);
}

function destroy(s) {}

PP.scenes.add("GameScene", preload, create, update, destroy);