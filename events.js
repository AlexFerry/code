addEventButton({
  id: "evento-1",
  label: {
    pt: "Livre de Preocupações",
    en: "Worry-Free",
  },
  category: "cat_events",
}, async function () {
  for (let level = 1; level <= 10; level++) {

    netManager.send("act.act_mini_game_start_c2s", {
      act_type: 224,
      chapter_id: level,
    });

    await sleep(800);

    netManager.send("act.act_mini_game_result_c2s", {
      act_type: 224,
      chapter_id: level,
      ext: [{ k: 0, v: 750, s: "" }],
      result: 1,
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

