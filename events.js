
addEventButton({
  id: "evento-1",
  label: {
    pt: "Desafio de Masmorras",
    en: "Dungeon Challenge",
  },
  category: "cat_events",
}, async function () {
  for (let level = 1; level <= 50; level++) {

    netManager.send("dungeon.dungeon_battle_start_c2s", {
      type: 16,
      level: level,
    });

    await sleep(800);

    netManager.send("dungeon.dungeon_battle_result_c2s", {
      type: 16,
      dungeon_id: level,
      result: 0,
    });

    await sleep(1200);
  }
});


addEventButton({
  id: "evento-2",
  label: {
    pt: "Desafio de Saltos",
    en: "Jumping Challenge",
  },
  category: "cat_events",
}, async function () {
  for (let chapter = 1; chapter <= 7; chapter++) {

    netManager.send("act.act_seven_trial_angry_bird_result_c2s", {
      act_type: 73,
      chapter_id: chapter,
      result: 1,
      step:1,
    });

    await sleep(500);
  }
});

