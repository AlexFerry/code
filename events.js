addEventButton({
  id: "evento-1",
  label: {
    pt: "Salto Alvorada",
    en: "Dawn Leap",
  },
  category: "cat_events",
}, async function () {
  for (let level = 1; level <= 4; level++) {

    netManager.send("act.act_mini_game_start_c2s", {
      act_type: 4185,
      chapter_id: level,
    });

    await sleep(800);

    netManager.send("act.act_jump_result_c2s", {
      act_type: 4185,
      chapter_id: level,
      distance: 50000,
      jump_cnt: 500,
      result: 1,
      rush_cnt: 50,
    });

    await sleep(800);

    netManager.send("act.act_jump_result_c2s", {
      act_type: 4185,
      chapter_id: 5,
      distance: 77923.654999999693,
      jump_cnt: 5000,
      result: 0,
      rush_cnt: 500,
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

