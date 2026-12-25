addEventButton({
  id: "evento-1",
  label: {
    pt: "Cruzada da Torre",
    en: "Tower Crusade",
  },
  category: "cat_events",
}, async function () {
  for (let level = 1; level <= 7; level++) {

    netManager.send("palu.palu_boss_challenge_c2s", {
      act_type: 4199,
      boss_id: level,
    });

    await sleep(800);

    netManager.send("act.act_jump_result_c2s", {
      act_type: 4199,
      boss_id: level,
      ext: [],
      manual_operators: 0,
      operators: [],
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

