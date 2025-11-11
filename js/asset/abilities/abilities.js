const abilities = {
    stability: {
      name: "Стійкість",
      mode: "passive",               // 🟢 постійний ефект
      actionType: "buff",
      type: "armor",
      basePower: 24,
      duration: 3,
      description: "Дає супер броню.",
      img: "../../img/nextLevel/orc/voin/shield.jpg"
    },
  
    rage: {
      name: "Лють",
      mode: "passive",               // 🟢 діє автоматично при певних умовах
      actionType: "buff",
      type: "attack",
      basePower: 43,
      condition: "lowHp",
      duration: 2,
      description: "Збільшує атаку, коли мало здоров’я.",
      img: "../../img/nextLevel/orc/voin/shield.jpg"
    },
  
    arrowShot: {
      name: "Постріл стрілою",
      mode: "active",                // 🔴 гравець активує вручну
      actionType: "attack",
      range: 3,
      damage: 30,
      description: "Стріляє в ворога на відстані.",
      img: "../../img/nextLevel/orc/voin/voin2.jpg"
    },
  
    immobilize: {
      name: "Знерухомлення",
      mode: "active",                // 🔴 це активна дія
      actionType: "special",
      effect: "immobilize",
      duration: 2,
      description: "Робить ціль нерухомою на 2 ходи.",
      img: "../../img/nextLevel/orc/voin/voin2.jpg"
    },
  
    teleport: {
      name: "Телепорт",
      mode: "active",                // 🔴 активується вручну
      actionType: "move",
      range: 5,
      description: "Переміщає юніта на іншу клітинку.",
      img: "../../img/nextLevel/orc/voin/voin2.jpg"
    },
  
    auraHeal: {
      name: "Аура лікування",
      mode: "passive",               // 🟢 постійно діє
      actionType: "aura",
      type: "hp",
      basePower: 601,
      perTurn: true,
      radius: 2,
      targets: "allies",
      duration: null,
      description: "Відновлює здоров’я союзників у радіусі 2 клітин.",
      img: "../../img/nextLevel/orc/voin/shield.jpg"
    }
  };
  
  window.abilities = abilities;