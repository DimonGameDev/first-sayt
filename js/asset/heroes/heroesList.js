window.heroes = [
    {
      id: 1,
      name: "Артеміс",
      attack: 45,
      armor: 15,
      hp: 101,
      range: 2,
      step: 3,
      critChance: 11,      // Шанс криту в % 
      critBlow: 2.0, // множник шкоди при криті
      img: "../../img/heroes/heroesList/artemis/artemis.jpg",
      description: "Майстриня лука, що може вражати ворогів на великій відстані. Її стріли отруєні і залишають тимчасовий ефект отрути.",
      abilitiesProgress: [
        { abilityId: 1, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 2, currentLevel: 1 },  
        { abilityId: 3, currentLevel: 1 },  
        { abilityId: 4, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 2,
      name: "Леон",
      attack: 60,
      armor: 25,
      hp: 102,
      range: 1,
      step: 2,
      critChance: 12,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/leon/leon.jpg",
      description: "Відважний лицар, який стоїть на передовій. Має потужний щит і може приймати удари замість союзників.",
      abilitiesProgress: [
        { abilityId: 5, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 6, currentLevel: 1 },  
        { abilityId: 7, currentLevel: 1 },  
        { abilityId: 8, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 3,
      name: "Міра",
      attack: 35,
      armor: 10,
      hp: 103,
      range: 3,
      step: 3,
      critChance: 13,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/mira/mira.jpg",
      description: "Магічна провидиця, яка послаблює ворогів і посилює союзників своїми чарами.",
      abilitiesProgress: [
        { abilityId: 9, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 10, currentLevel: 1 },  
        { abilityId: 11, currentLevel: 1 },  
        { abilityId: 12, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 4,
      name: "Дімон",
      attack: 45,
      armor: 15,
      hp: 104,
      range: 2,
      step: 3,
      critChance: 14,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/dimon/dimon.jpg",
      description: "Майстриня лука, що може вражати ворогів на великій відстані. Її стріли отруєні і залишають тимчасовий ефект отрути.",
      abilitiesProgress: [
        { abilityId: 13, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 14, currentLevel: 1 },  
        { abilityId: 15, currentLevel: 1 },  
        { abilityId: 16, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 5,
      name: "Саня",
      attack: 60,
      armor: 25,
      hp: 105,
      range: 1,
      step: 2,
      critChance: 15,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/sanya/sanya.jpg",
      description: "Відважний лицар, який стоїть на передовій. Має потужний щит і може приймати удари замість союзників.",
      abilitiesProgress: [
        { abilityId: 17, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 18, currentLevel: 1 },  
        { abilityId: 19, currentLevel: 1 },  
        { abilityId: 20, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 6,
      name: "Льоня",
      attack: 35,
      armor: 10,
      hp: 106,
      range: 3,
      step: 3,
      critChance: 16,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/lonya/lonya.jpg",
      description: "Магічна провидиця, яка послаблює ворогів і посилює союзників своїми чарами.",
      abilitiesProgress: [
        { abilityId: 21, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 22, currentLevel: 1 },  
        { abilityId: 23, currentLevel: 1 },  
        { abilityId: 24, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 7,
      name: "Вася",
      attack: 45,
      armor: 15,
      hp: 107,
      range: 2,
      step: 3,
      critChance: 17,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/vasya/vasya.jpg",
      description: "Майстриня лука, що може вражати ворогів на великій відстані. Її стріли отруєні і залишають тимчасовий ефект отрути.",
      abilitiesProgress: [
        { abilityId: 25, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 26, currentLevel: 1 },  
        { abilityId: 27, currentLevel: 1 },  
        { abilityId: 28, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 8,
      name: "Петро",
      attack: 60,
      armor: 25,
      hp: 108,
      range: 1,
      step: 2,
      critChance: 18,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/petro/petro.jpg",
      description: "Відважний лицар, який стоїть на передовій. Має потужний щит і може приймати удари замість союзників.",
      abilitiesProgress: [
        { abilityId: 29, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 30, currentLevel: 1 },  
        { abilityId: 31, currentLevel: 1 },  
        { abilityId: 32, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 9,
      name: "Рома",
      attack: 35,
      armor: 10,
      hp: 109,
      range: 3,
      step: 3,
      critChance: 19,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/roma/roma.jpg",
      description: "Магічна провидиця, яка послаблює ворогів і посилює союзників своїми чарами.",
      abilitiesProgress: [
        { abilityId: 33, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 34, currentLevel: 1 },  
        { abilityId: 35, currentLevel: 1 },  
        { abilityId: 36, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 10,
      name: "Максім",
      attack: 45,
      armor: 15,
      hp: 110,
      range: 2,
      step: 3,
      critChance: 20,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/maxim/maxim.jpg",
      description: "Майстриня лука, що може вражати ворогів на великій відстані. Її стріли отруєні і залишають тимчасовий ефект отрути.",
      abilitiesProgress: [
        { abilityId: 37, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 38, currentLevel: 1 },  
        { abilityId: 39, currentLevel: 1 },  
        { abilityId: 40, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 11,
      name: "Люда",
      attack: 60,
      armor: 25,
      hp: 111,
      range: 1,
      step: 2,
      critChance: 21,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/luda/luda.jpg",
      description: "Відважний лицар, який стоїть на передовій. Має потужний щит і може приймати удари замість союзників.",
      abilitiesProgress: [
        { abilityId: 41, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 42, currentLevel: 1 },  
        { abilityId: 43, currentLevel: 1 },  
        { abilityId: 44, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 12,
      name: "Марина",
      attack: 35,
      armor: 10,
      hp: 112,
      range: 3,
      step: 3,
      critChance: 22,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/maryna/maryna.jpg",
      description: "Магічна провидиця, яка послаблює ворогів і посилює союзників своїми чарами.",
      abilitiesProgress: [
        { abilityId: 45, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 46, currentLevel: 1 },  
        { abilityId: 47, currentLevel: 1 },  
        { abilityId: 48, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 13,
      name: "Юля",
      attack: 45,
      armor: 15,
      hp: 113,
      range: 2,
      step: 3,
      critChance: 23,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/yula/yula.jpg",
      description: "Майстриня лука, що може вражати ворогів на великій відстані. Її стріли отруєні і залишають тимчасовий ефект отрути.",
      abilitiesProgress: [
        { abilityId: 49, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 50, currentLevel: 1 },  
        { abilityId: 51, currentLevel: 1 },  
        { abilityId: 52, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 14,
      name: "Даша",
      attack: 60,
      armor: 25,
      hp: 114,
      range: 1,
      step: 2,
      critChance: 24,      // Шанс криту в % 
      critBlow: 2.0,
      img: "../../img/heroes/heroesList/dasha/dasha.jpg",
      description: "Відважний лицар, який стоїть на передовій. Має потужний щит і може приймати удари замість союзників.",
      abilitiesProgress: [
        { abilityId: 53, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 54, currentLevel: 1 },  
        { abilityId: 55, currentLevel: 1 },  
        { abilityId: 56, currentLevel: 1 }  
      ],
      effects: []
    },
    {
      id: 15,
      name: "Влада",
      attack: 35,
      armor: 10,
      hp: 115,
      range: 3,
      step: 3,
      critChance: 25,      // Шанс криту в % 
      critBlow: 2.0,
        img: "../../img/heroes/heroesList/vlada/vlada.jpg",
      description: "Магічна провидиця, яка послаблює ворогів і посилює союзників своїми чарами.",
      abilitiesProgress: [
        { abilityId: 57, currentLevel: 1 },  // з права це активний рівень,досягнутий
        { abilityId: 58, currentLevel: 1 },  
        { abilityId: 59, currentLevel: 1 },  
        { abilityId: 60, currentLevel: 1 }  
      ],
      effects: []
    }
  ];

  // console.log(heroes); // масив доступний глобально
  // console.log(heroes[14].abilitiesProgress[0].abilityId);