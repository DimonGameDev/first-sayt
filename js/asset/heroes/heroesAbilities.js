window.heroesAbilities = {
    // Здібності для Артеміс (Лучниця)
    artemis: [
      {
        id: 1,
        name: "Отруєна стріла",
        type: "active",
        img: "../../img/heroes/heroesList/artemis/efectImg/efectOne.jpg",
        description: "Випускає отруєну стрілу, яка завдає шкоди та накладає отруту.",
        shortDesc: "Шкода + отрута",
        currentLevel: 1, // Поточний рівень здібності
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий) ТТ
          {
            levelId: 101,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 6,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 102,
            level: 2,
            damage: 32,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 103,
            level: 3,
            damage: 39,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 10,     // +4 шкоди від отрути
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 104,
            level: 4,
            damage: 45,           // +20 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 13,     // +6 шкоди від отрути
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 2,
        name: "Залп стріл",
        type: "active",
        img: "../../img/heroes/heroesList/artemis/efectImg/efectTwo.jpg",
        description: "Випускає 3 стріли одночасно, вражаючи до 3 ворогів поспіль.",
        shortDesc: "Атака 3 ворогів",
        damage: 15,
        targets: 3,
        cooldown: 3,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 201,
            level: 1,
            damage: 225,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 202,
            level: 2,
            damage: 235,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 203,
            level: 3,
            damage: 250,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 204,
            level: 4,
            damage: 270,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 3,
        name: "Точний постріл",
        type: "active",
        img: "../../img/heroes/heroesList/artemis/efectImg/efectThree.jpg",
        description: "Прицільний постріл з 100% шансом критичного удару.",
        shortDesc: "Гарантований кріт",
        damage: 40,
        critChance: 100,
        cooldown: 4,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 301,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 302,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 303,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 304,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 4,
        name: "Дощ стріл",
        type: "active",
        img: "../../img/heroes/heroesList/artemis/efectImg/efectFour.jpg",
        description: "Масовий обстріл області 3x3 клітинки, завдає шкоди всім ворогам у зоні.",
        shortDesc: "Масова атака",
        damage: 20,
        areaSize: 3,
        cooldown: 5,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 401,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 402,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 403,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 404,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      }
    ],
  
    // Здібності для Леон (Лицар)
    leon: [
      {
        id: 5,
        name: "Щит захисника",
        type: "active",
        img: "../../img/heroes/heroesList/leon/efectImg/efectOne.jpg",
        description: "Піднімає щит, збільшуючи броню на 50% на 2 ходи.",
        shortDesc: "+50% броні",
        armorBoost: 50,
        duration: 2,
        cooldown: 3,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 501,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 502,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 503,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 504,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 6,
        name: "Провокація",
        type: "active",
        img: "../../img/heroes/heroesList/leon/efectImg/efectTwo.jpg",
        description: "Змушує ворогів у радіусі 2 клітинок атакувати лише Леона протягом 1 ходу.",
        shortDesc: "Приваблює ворогів",
        radius: 2,
        duration: 1,
        cooldown: 4,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 601,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 602,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 603,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 604,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 7,
        name: "Могутній удар",
        type: "active",
        img: "../../img/heroes/heroesList/leon/efectImg/efectThree.jpg",
        description: "Потужний удар мечем, що завдає 200% шкоди та відкидає ворога на 1 клітинку.",
        shortDesc: "200% шкоди + відкидання",
        damageMultiplier: 2,
        knockback: 1,
        cooldown: 2,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 701,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 702,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 703,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 704,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 8,
        name: "Останній рубіж",
        type: "active",
        img: "../../img/heroes/heroesList/leon/efectImg/efectFour.jpg",
        description: "Якщо HP падає нижче 30%, автоматично відновлює 40% HP. Спрацьовує 1 раз за бій.",
        shortDesc: "Автовідновлення при 30% HP",
        hpThreshold: 30,
        healPercent: 40,
        usesPerBattle: 1,
        cooldown: 0,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 801,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 802,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 803,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 804,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      }
    ],
  
    // Здібності для Міра (Маг)
    mira: [
      {
        id: 9,
        name: "Щит захисника", //TT
        type: "active",
        img: "../../img/heroes/heroesList/mira/efectImg/efectOne.jpg",
        description: "Піднімає щит і збільшує свою броні.",
        shortDesc: "+50% броні",
        // damage: 30,
        armorBoost: 50,
        burnDuration: 1,
        // burnDamage: 8,
        cooldown: 4,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 901,
            level: 1,
            armorBoost: 50,
            poisonDuration: 1,
            cooldown: 6,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 902,
            level: 2,
            armorBoost: 50,           // +10 шкоди
            poisonDuration: 1,    // +1 хід отрути
            cooldown: 6,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 903,
            level: 3,
            armorBoost: 55,           // +15 шкоди
            poisonDuration: 1,    // +1 хід отрути
            cooldown: 6,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 904,
            level: 4,
            armorBoost: 60,          
            poisonDuration: 1,    
            cooldown: 6,          // -1 до перезарядки
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 10,
        name: "Забіг",
        type: "active",
        img: "../../img/heroes/heroesList/mira/efectImg/efectTwo.jpg",
        description: "Якщо герой пройшов свій шлях повний і лише прямо, то у всіх ворогів в кінці поряд стоячих - знімає бронію.",
        shortDesc: "знімає бронію у ворогів",
       armorMinus: -10,
        duration: 1,
        cooldown: 4,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий) ТТ
          {
            levelId: 1001,
            level: 1,
            armorMinus: -10,
            poisonDuration: 1,
            cooldown: 4,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1002,
            level: 2,
            armorMinus: -15,          
            poisonDuration: 1,          
            cooldown: 4,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1003,
            level: 3,
            armorMinus: -20,           
            poisonDuration: 1,    
            cooldown: 4,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1004,
            level: 4,
            armorMinus: -25,          
            poisonDuration: 1,    
            cooldown: 4,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 11,
        name: "Крижаний шип",
        type: "active",
        img: "../../img/heroes/heroesList/mira/efectImg/efectThree.jpg",
        description: "Випускає крижаний шип, що завдає шкоди та сповільнює ворога на 1 хід (крок -1).",
        shortDesc: "Шкода + сповільнення",
        damage: 25,
        slowDuration: 1,
        slowAmount: 1,
        cooldown: 2,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1101,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1102,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,   // +1 хід отрути
            poisonDamage: 8,      
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1103,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1104,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      },
      {
        id: 12,
        name: "Ланцюгова блискавка",
        type: "active",
        img: "../../img/heroes/heroesList/mira/efectImg/efectFour.jpg",
        description: "Блискавка, що вражає ціль та стрибає на 2 інших найближчих ворогів зі зменшеною шкодою.",
        shortDesc: "Атакує 3 ворогів ланцюгом",
        damage: 35,
        chainTargets: 2,
        chainDamageReduction: 30,
        cooldown: 4,
        maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1201,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1202,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1203,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1204,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
      }
    ],
    dimon: [
        {
          id: 13,
          name: "Подвійна атака", //TT
          type: "active",
          img: "../../img/heroes/heroesList/dimon/efectImg/efectOne.jpg",
          description: "Робить 2 атаки підряд по одній цілі.",
          shortDesc: "2 атаки підряд",
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1301,
            level: 1,
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1302,
            level: 2,
            cooldown: 5,
            descripLevel: "Обидві атаки з максимальним уроном.",
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1303,
            level: 3,
            descripLevel: "Обидві атаки з максимальним уроном + 10% урону.",
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1304,
            level: 4,
            descripLevel: "Обидві атаки з максимальним уроном + кріт.",
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 14,
          name: "Залп стріл",
          type: "active",
          img: "../../img/heroes/heroesList/dimon/efectImg/efectTwo.jpg",
          description: "Випускає 3 стріли одночасно, вражаючи до 3 ворогів поспіль.",
          shortDesc: "Атака 3 ворогів",
          damage: 15,
          targets: 3,
          cooldown: 3,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1401,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1402,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1403,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1404,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 15,
          name: "Точний постріл",
          type: "active",
          img: "../../img/heroes/heroesList/dimon/efectImg/efectThree.jpg",
          description: "Прицільний постріл з 100% шансом критичного удару.",
          shortDesc: "Гарантований кріт",
          damage: 40,
          critChance: 100,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1501,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1502,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1503,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1504,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 16,
          name: "Дощ стріл",
          type: "active",
          img: "../../img/heroes/heroesList/dimon/efectImg/efectFour.jpg",
          description: "Масовий обстріл області 3x3 клітинки, завдає шкоди всім ворогам у зоні.",
          shortDesc: "Масова атака",
          damage: 20,
          areaSize: 3,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1601,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1602,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1603,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1604,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
    
      // Здібності для Леон (Лицар)
      sanya: [
        {
          id: 17,
          name: "Мітка", //TT
          type: "active",
            img: "../../img/heroes/heroesList/sanya/efectImg/efectOne.jpg",
          description: "Ставить мітку на ворога, його видно на карті.",
          shortDesc: "Мітка на ворога",
          duration: 3,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1701,
            level: 1,
            poisonDuration: 3,
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1702,
            level: 2,
            poisonDuration: 3,
            descripLevel: "+10% шкоди.",    
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1703,
            level: 3,       
            poisonDuration: 3,
            descripLevel: "+10% шкоди, уповільнює жертву, віднімає 1 клітинку від кроку",
            stepMinus: 1,     
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1704,
            level: 4,
            poisonDuration: 3,
            descripLevel: "+10% шкоди, уповільнює жертву, віднімає 2 клітинку від кроку",
            stepMinus: 2,     
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 18,
          name: "Провокація",
          type: "active",
          img: "../../img/heroes/heroesList/sanya/efectImg/efectTwo.jpg",
          description: "Змушує ворогів у радіусі 2 клітинок атакувати лише Леона протягом 1 ходу.",
          shortDesc: "Приваблює ворогів",
          radius: 2,
          duration: 1,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1801,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1802,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1803,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1804,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 19,
          name: "Могутній удар",
          type: "active",
          img: "../../img/heroes/heroesList/sanya/efectImg/efectThree.jpg",
          description: "Потужний удар мечем, що завдає 200% шкоди та відкидає ворога на 1 клітинку.",
          shortDesc: "200% шкоди + відкидання",
          damageMultiplier: 2,
          knockback: 1,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 1901,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 1902,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 1903,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 1904,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 20,
          name: "Останній рубіж",
          type: "active",
            img: "../../img/heroes/heroesList/sanya/efectImg/efectFour.jpg",
          description: "Якщо HP падає нижче 30%, автоматично відновлює 40% HP. Спрацьовує 1 раз за бій.",
          shortDesc: "Автовідновлення при 30% HP",
          hpThreshold: 30,
          healPercent: 40,
          usesPerBattle: 1,
          cooldown: 0,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2001,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2002,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2003,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2004,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
    
      // Здібності для Міра (Маг)
      lonya: [
        {
          id: 21,
          name: "Канат",
          type: "active",
          img: "../../img/heroes/heroesList/lonya/efectImg/efectOne.jpg",
          description: "Запускає канат в якусь кокретну точку в темноті, якщо там є ворожий юніт, то вонопідтягне йогона першу відкриту клітинку.Не діє на місця регену.",
          shortDesc: "Запускає канат на ворога.",
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2101,
            level: 1,
            descripLevel: "Кидає на 10 клітинок після краю темноти.",
            rangeCell: 10,  //Кількість клітинок, які може пройти канат
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2102,
            level: 2,
            descripLevel: "Кидає на 12 клітинок після краю темноти.",
            rangeCell: 12,  //Кількість клітинок, які може пройти канат
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2103,
            level: 3,
            descripLevel: "Кидає на 14 клітинок після краю темноти + 10% урону.",
            damage: 10,
            rangeCell: 14,  //Кількість клітинок, які може пройти канат
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2104,
            level: 4,
            descripLevel: "Кидає на 14 клітинок після краю темноти + 20% урону.",
            damage: 20,
            rangeCell: 14,  //Кількість клітинок, які може пройти канат
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 22,
          name: "Благословення",
          type: "active",
            img: "../../img/heroes/heroesList/lonya/efectImg/efectTwo.jpg",
          description: "Посилює союзника, збільшуючи його атаку на 30% на 3 ходи.",
          shortDesc: "+30% атаки союзнику",
          attackBoost: 30,
          duration: 3,
          cooldown: 3,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2201,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2202,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2203,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2204,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 23,
          name: "Крижаний шип",
          type: "active",
          img: "../../img/heroes/heroesList/lonya/efectImg/efectThree.jpg",
          description: "Випускає крижаний шип, що завдає шкоди та сповільнює ворога на 1 хід (крок -1).",
          shortDesc: "Шкода + сповільнення",
          damage: 25,
          slowDuration: 1,
          slowAmount: 1,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2301,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2302,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2303,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2304,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 24,
          name: "Ланцюгова блискавка",
          type: "active",
            img: "../../img/heroes/heroesList/lonya/efectImg/efectFour.jpg",
          description: "Блискавка, що вражає ціль та стрибає на 2 інших найближчих ворогів зі зменшеною шкодою.",
          shortDesc: "Атакує 3 ворогів ланцюгом",
          damage: 35,
          chainTargets: 2,
          chainDamageReduction: 30,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2401,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2402,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2403,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2404,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
      vasya: [
        {
          id: 25,
          name: "Розвід куля", //tt
          type: "active",
            img: "../../img/heroes/heroesList/vasya/efectImg/efectOne.jpg",
          description: "Запускає розвід-кулю над вказаною територією.",
          shortDesc: "Розвідка території",
          rangeCell: 4,  //Кількість клітинок, які відкриються
          maxLevel: 5,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2501,
            level: 1,
            rangeCell: 4,
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2502,
            level: 2,
            rangeCell: 9,
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2503,
            level: 3,
            rangeCell: 16,
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2504,
            level: 4,
            rangeCell: 16,
            cooldown: 4,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 26,
          name: "Отруєна територія", //tt
          type: "active",
              img: "../../img/heroes/heroesList/vasya/efectImg/efectTwo.jpg",
          description: "Отруює територію, всі хто на ній стоїть отримує урон.",
          shortDesc: "Урон на території",
          damage: 15,
          targets: 3,
          cooldown: 3,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2601,
            level: 1,
            rangeCell: 1,  //Кількість клітинок, які може орувати
            poisonDuration: 2,
            poisonDamage: 10,
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2602,
            level: 2,
            rangeCell: 4,  //Кількість клітинок, які може орувати          // +10 шкоди
            poisonDuration: 2,    
            poisonDamage: 15,     
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2603,
            level: 3,
            rangeCell: 4,  //Кількість клітинок, які може орувати           // +15 шкоди
            poisonDuration: 2,    
            poisonDamage: 20,
            stepMinus: 2, 
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2604,
            level: 4,
            rangeCell: 4,  //Кількість клітинок, які може орувати           // +20 шкоди
            poisonDuration: 2,    // +1 хід отрути
            poisonDamage: 25,
            stepMinus: 2,     
            cooldown: 5,  
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 27,
          name: "Точний постріл",
          type: "active",
              img: "../../img/heroes/heroesList/vasya/efectImg/efectThree.jpg",
          description: "Прицільний постріл з 100% шансом критичного удару.",
          shortDesc: "Гарантований кріт",
          damage: 40,
          critChance: 100,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2701,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2702,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2703,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2704,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 28,
          name: "Дощ стріл",
          type: "active",
            img: "../../img/heroes/heroesList/vasya/efectImg/efectFour.jpg",
          description: "Масовий обстріл області 3x3 клітинки, завдає шкоди всім ворогам у зоні.",
          shortDesc: "Масова атака",
          damage: 20,
          areaSize: 3,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2801,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2802,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2803,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2804,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
    
      // Здібності для Леон (Лицар)
      petro: [
        {
          id: 29, 
          name: "Удар по площині", //tt
          type: "active",
              img: "../../img/heroes/heroesList/petro/efectImg/efectOne.jpg",
          description: "Удар по площині, завдає шкоди всім ворогам у зоні.",
          shortDesc: "+50% урону",
          duration: 2,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 2901,
            level: 1,
            descripLevel: "По боковим клітинам іде 50% урону",
            poisonDamage: 50,
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 2902,
            level: 2,
            descripLevel: "По боковим клітинам іде 70% урону і віднімає 1 клітинку від кроку",        
            poisonDamage: 70, 
            stepMinus: 1, 
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 2903,
            level: 3,
            descripLevel: "По боковим клітинам іде 70% урону і віднімає 2 клітинку від кроку і по боковим 50% урону",
            poisonDamage: 70, 
            sideDamage: 50,
            stepMinus: 2,       
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 2904,
            level: 4,
            descripLevel: "По боковим клітинам іде 90% урону і віднімає 2 клітинку від кроку  і по боковим 70% урону",              
            poisonDamage: 90,
            sideDamage: 70,    
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 30,
          name: "Телепорт", //tt
          type: "active",
            img: "../../img/heroes/heroesList/petro/efectImg/efectTwo.jpg",
          description: "Телепорт.",
          shortDesc: "Телепорт",
          radius: 4,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3001,
            level: 1,
            radius: 4,
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3002,
            level: 2,
            radius: 5,
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3003,
            level: 3,
            radius: 6,
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3004,
            level: 4,
            radius: 7,
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 31,
          name: "Могутній удар",
          type: "active",
              img: "../../img/heroes/heroesList/petro/efectImg/efectThree.jpg",
          description: "Потужний удар мечем, що завдає 200% шкоди та відкидає ворога на 1 клітинку.",
          shortDesc: "200% шкоди + відкидання",
          damageMultiplier: 2,
          knockback: 1,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3101,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3102,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3103,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3104,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 32,
          name: "Останній рубіж",
          type: "active",
                img: "../../img/heroes/heroesList/petro/efectImg/efectFour.jpg",
          description: "Якщо HP падає нижче 30%, автоматично відновлює 40% HP. Спрацьовує 1 раз за бій.",
          shortDesc: "Автовідновлення при 30% HP",
          hpThreshold: 30,
          healPercent: 40,
          usesPerBattle: 1,
          cooldown: 0,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3201,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3202,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3203,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3204,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
    
      // Здібності для Міра (Маг)
      roma: [
        {
          id: 33,
          name: "Збільшений кріт", //tt
          type: "passive",
          img: "../../img/heroes/heroesList/roma/efectImg/efectOne.jpg",
          description: "Збільшує шанс кріта на 9%.",
          shortDesc: "Збільшений шанс кріта",
          critChance: 9,
          critDamageMax: 1.2,
          critDamageMin: 1.4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3301,
            level: 1,
            descripLevel: "Збільшує шанс кріта до 9% і збільшує сам кріт від 1.2 до 1.4",
            critChance: 9,
            critDamageMin: 1.2,
            critDamageMax: 1.4,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3302,
            level: 2,
            descripLevel: "Збільшує шанс кріта до 10% і збільшує сам кріт від 1.4 до 1.6",
            critChance: 10,
            critDamageMin: 1.4,
            critDamageMax: 1.6,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3303,
            level: 3,
            descripLevel: "Збільшує шанс кріта до 12% і збільшує сам кріт від 1.5 до 1.8",
            critChance: 12,
            critDamageMin: 1.5,
            critDamageMax: 1.8,
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3304,
            level: 4,
            descripLevel: "Збільшує шанс кріта до 14% і збільшує сам кріт від 1.7 до 2.1",
            critChance: 14,
            critDamageMin: 1.7,
            critDamageMax: 2.1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 34,
          name: "Благословення",
          type: "active",
            img: "../../img/heroes/heroesList/roma/efectImg/efectTwo.jpg",
          description: "Посилює союзника, збільшуючи його атаку на 30% на 3 ходи.",
          shortDesc: "+30% атаки союзнику",
          attackBoost: 30,
          duration: 3,
          cooldown: 3,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3401,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3402,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3403,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3404,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 35,
          name: "Крижаний шип",
          type: "active",
              img: "../../img/heroes/heroesList/roma/efectImg/efectThree.jpg",
          description: "Випускає крижаний шип, що завдає шкоди та сповільнює ворога на 1 хід (крок -1).",
          shortDesc: "Шкода + сповільнення",
          damage: 25,
          slowDuration: 1,
          slowAmount: 1,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3501,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3502,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3503,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3504,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 36,
          name: "Ланцюгова блискавка",
          type: "active",
            img: "../../img/heroes/heroesList/roma/efectImg/efectFour.jpg",
          description: "Блискавка, що вражає ціль та стрибає на 2 інших найближчих ворогів зі зменшеною шкодою.",
          shortDesc: "Атакує 3 ворогів ланцюгом",
          damage: 35,
          chainTargets: 2,
          chainDamageReduction: 30,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3601,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3602,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3603,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3604,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
      maxim: [
        {
          id: 37,
          name: "Удар магією по площині", //tt
          type: "active",
              img: "../../img/heroes/heroesList/maxim/efectImg/efectOne.jpg",
          description: "Удар магією по площині, .",
          shortDesc: "Урон по площині",
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3701,
            level: 1,
            cellDamage: 9,
            damage: 60,
            descripLevel: "Урон по площі всім по 60% від атаки.",
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3702,
            level: 2,
            cellDamage: 9,
            damage: 65,
            armorMinus: 2,          
            descripLevel: "Урон по площі всім по 60% від атаки і - 2 броні.",
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3703,
            level: 3,
            cellDamage: 9,
            damage: 70,
            stepMinus: 1,
            armorMinus: 2,           
            descripLevel: "Урон по площі всім по 60% від атаки і - 2 броні і - 1 крок.",
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3704,
            level: 4,
            cellDamage: 9,
            damage: 70,
            stepMinus: 2,
            armorMinus: 2,           
            descripLevel: "Урон по площі всім по 60% від атаки і - 2 броні і - 2 крок.",
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 38,
          name: "Бонуси союзнику",
          type: "active",
            img: "../../img/heroes/heroesList/maxim/efectImg/efectTwo.jpg",
          description: "Дає союзнику деякі бонуси.",
          shortDesc: "Дає союзнику деякі бонуси",
          damage: 15,
          cooldown: 3,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3801, //tt
            level: 1,
            descripLevel: "+10% атаки, + 5% броні на 1 хід.",
            poisonDuration: 1,
            damage: 10, //%
            armorBoost: 5, //% броні
            cooldown: 5, 
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3802,
            level: 2,
            descripLevel: "+13% атаки, + 7% броні на 2 хід.",
            poisonDuration: 1,
            damage: 10, //%
            armorBoost: 5, //% броні      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3803,
            level: 3,
            descripLevel: "+13% атаки, + 7% броні на 2 хід + 1 крок.",
            poisonDuration: 1,
            damage: 10, //%
            armorBoost: 5, //% броні 
            stepPlus: 1,       
            cooldown: 1,          
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3804,
            level: 4,
            descripLevel: "+15% атаки, + 10% броні на 2 хід + 2 кроки.",
            poisonDuration: 1,
            damage: 10, //%
            armorBoost: 5, //% броні    
            stepPlus: 2,
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 39,
          name: "Точний постріл",
          type: "active",
              img: "../../img/heroes/heroesList/maxim/efectImg/efectThree.jpg",
          description: "Прицільний постріл з 100% шансом критичного удару.",
          shortDesc: "Гарантований кріт",
          damage: 40,
          critChance: 100,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 3901,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 3902,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 3903,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 3904,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 40,
          name: "Дощ стріл",
          type: "active",
            img: "../../img/heroes/heroesList/maxim/efectImg/efectFour.jpg",
          description: "Масовий обстріл області 3x3 клітинки, завдає шкоди всім ворогам у зоні.",
          shortDesc: "Масова атака",
          damage: 20,
          areaSize: 3,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4001,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4002,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4003,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4004,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
    
      // Здібності для Леон (Лицар)
      luda: [
        {
          id: 41,
          name: "Бонуси союзникам", //tt
          type: "active",
              img: "../../img/heroes/heroesList/luda/efectImg/efectOne.jpg",
          description: "Піднімає щит, збільшуючи броню на 50% на 2 ходи.",
          shortDesc: "Бонуси союзникам",
          armorBoost: 50,
          duration: 2,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4101,
            level: 1,
            descripLevel: "3 броні + 5% урону + 10% хп.",
            cellDamage: 13, // кількість клітинок(по 2 клітинки в сторони від героя)
            armorBoost: 3,
            damagePercent: 5, //%
            hpPercent: 10, //%
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4102,
            level: 2,
            descripLevel: "3 броні + 6% урону + 15% хп.",
            cellDamage: 13, // кількість клітинок(по 2 клітинки в сторони від героя)
            armorBoost: 3,
            damagePercent: 6, //%
            hpPercent: 15, //%      
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4103,
            level: 3,
            descripLevel: "3 броні + 6% урону + 15% хп + зняття всіх негативніх ефектів.",
            cellDamage: 13, // кількість клітинок(по 2 клітинки в сторони від героя)
            armorBoost: 3,
            damagePercent: 6, //%
            hpPercent: 15, //%  
            removeNegativeEffects: true,
            cooldown: 5,          
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4104,
            level: 4,
            descripLevel: "5 броні + 8% урону + 20% хп + зняття всіх негативніх ефектів.",
            cellDamage: 13, // кількість клітинок(по 2 клітинки в сторони від героя)
            armorBoost: 5,
            damagePercent: 8, //%
            hpPercent: 20, //%     // +6 шкоди від отрути
            removeNegativeEffects: true,
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 42,
          name: "Знерухомлення", //tt
          type: "active",
            img: "../../img/heroes/heroesList/luda/efectImg/efectTwo.jpg",
          description: "Знерухомлює ворога.",
          shortDesc: "Знерухомлює ворога",
          radius: 5,
          duration: 1,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4201,
            level: 1,
            descripLevel: "Юніт може ходити лише на 1 крок.",
            step: 1,
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4202,
            level: 2,
            descripLevel: "Юніт може ходити лише на 1 крок, його броня -20%.",
            step: 1,
            armorBoostPercent: -20, //% броні
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4203,
            level: 3,
            descripLevel: "Юніт може ходити лише на 1 крок, його броня -20%, атака -30%.",
            step: 1,
            armorBoostPercent: -20, //% броні
            attackBoostPercent: -30, //% атаки
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4204,
            level: 4,
            descripLevel: "Юніт може ходити і атакувати і його броня -20%.",
            step: 0,
            armorBoostPercent: -20, //% броні
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 43,
          name: "Могутній удар",
          type: "active",
              img: "../../img/heroes/heroesList/luda/efectImg/efectThree.jpg",
          description: "Потужний удар мечем, що завдає 200% шкоди та відкидає ворога на 1 клітинку.",
          shortDesc: "200% шкоди + відкидання",
          damageMultiplier: 2,
          knockback: 1,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4301,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4302,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4303,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4304,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 44,
          name: "Останній рубіж",
          type: "active",
            img: "../../img/heroes/heroesList/luda/efectImg/efectFour.jpg",
          description: "Якщо HP падає нижче 30%, автоматично відновлює 40% HP. Спрацьовує 1 раз за бій.",
          shortDesc: "Автовідновлення при 30% HP",
          hpThreshold: 30,
          healPercent: 40,
          usesPerBattle: 1,
          cooldown: 0,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4401,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4402,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4403,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4404,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
    
      // Здібності для Міра (Маг)
      maryna: [
        {
          id: 44,
          name: "Вогняна стріла", //tt
          type: "active",
              img: "../../img/heroes/heroesList/maryna/efectImg/efectOne.jpg",
          description: "Запускає вогняну стрілу, яка летить поки в когось не влучить.",
          shortDesc: "Запускає вогняну стрілу, яка летить поки в когось не влучить",
          damage: 30,
          burnDuration: 2,
          burnDamage: 8,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4501,
            level: 1,
            descripLevel: "+10% до урону.",
            damagePercent: 10,
            cooldown: 5,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4502,
            level: 2,
            descripLevel: "+12% до урону - 1 step у ворогf.",
            damagePercent: 12, 
            stepMinus: 1,
            cooldown: 5,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4503,
            level: 3,
            descripLevel: "+15% до урону - 2 step у ворогf.",
            damagePercent: 15, 
            stepMinus: 2,
            cooldown: 5,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4504,
            level: 4,
            descripLevel: "+20% до урону - 3 step у ворогf.",
            damagePercent: 20, 
            stepMinus: 3,
            cooldown: 5,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 46,
          name: "Стрибок", //tt
          type: "active",
            img: "../../img/heroes/heroesList/maryna/efectImg/efectTwo.jpg",
          description: "Стрибає через будб що.",
          shortDesc: "Стрибок через клітинку",
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4601,
            level: 1,
            descripLevel: "Стрибок через 1 клітинку.",
            stepJump: 1,
            cooldown: 4,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4602,
            level: 2,
            descripLevel: "Стрибок через 1 клітинку + 1 range на цей хід.",
            stepJump: 1,
            rangeBoost: 1,
            cooldown: 4,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4603,
            level: 3,
            descripLevel: "Стрибок через 1 клітинку + 1 range на цей хід і підвищений шанс кріта 15%.",
            stepJump: 1,
            rangeBoost: 1,
            critChanceBoostPercent: 15,
            cooldown: 4,         
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4604,
            level: 4,
            descripLevel: "Стрибок через 1 клітинку + 1 range на цей хід і підвищений шанс кріта 15% і 15% броні.",
            stepJump: 1,
            rangeBoost: 1,
            critChanceBoostPercent: 15,
            armorBoostPercent: 15,
            cooldown: 4,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 47,
          name: "Крижаний шип",
          type: "active",
              img: "../../img/heroes/heroesList/maryna/efectImg/efectThree.jpg",
          description: "Випускає крижаний шип, що завдає шкоди та сповільнює ворога на 1 хід (крок -1).",
          shortDesc: "Шкода + сповільнення",
          damage: 25,
          slowDuration: 1,
          slowAmount: 1,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4701,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4702,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4703,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4704,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 48,
          name: "Ланцюгова блискавка",
          type: "active",
            img: "../../img/heroes/heroesList/maryna/efectImg/efectFour.jpg",
          description: "Блискавка, що вражає ціль та стрибає на 2 інших найближчих ворогів зі зменшеною шкодою.",
          shortDesc: "Атакує 3 ворогів ланцюгом",
          damage: 35,
          chainTargets: 2,
          chainDamageReduction: 30,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4801,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4802,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4803,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4804,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
      yula: [
        {
          id: 49,
          name: "Збирач душ(аура)", //tt
          type: "active",
              img: "../../img/heroes/heroesList/yula/efectImg/efectOne.jpg",
          description: "Збирає душі ворогів, щоб убити їх.",
          shortDesc: "Збирає душі ворогів, якщо герой вмре, то накопичені душі знищуються.",
          damage: 25,
          poisonDuration: 3,
          poisonDamage: 5,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 4901,
            level: 1,
            descripLevel: "За кожного вбитого ним ворога +2 атаки.",
            soulCount: 0,
            soulMaxCount: 10,
            attackBoost: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 4902,
            level: 2,
            descripLevel: "За кожного вбитого ним ворога +3 атаки, але максимум 15 душ.",
            soulCount: 0,
            soulMaxCount: 15,
            attackBoost: 3,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 4903,
            level: 3,
            descripLevel: "За кожного вбитого ворога поряд з героєм +3 атаки, але максимум 20 душ(9 клітинок).",
            soulCount: 0,
            soulMaxCount: 20,
            attackBoost: 3,
            rangeCount: 9, 
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 4904,
            level: 4,
            descripLevel: "За кожного вбитого ворога поряд з героєм +3 атаки, але максимум 20 душ(13 клітинок).",
            soulCount: 0,
            soulMaxCount: 20,
            attackBoost: 3,
            rangeCount: 13,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 50,
          name: "Залп стріл",
          type: "active",
            img: "../../img/heroes/heroesList/yula/efectImg/efectTwo.jpg",
          description: "Випускає 3 стріли одночасно, вражаючи до 3 ворогів поспіль.",
          shortDesc: "Атака 3 ворогів",
          damage: 15,
          targets: 3,
          cooldown: 3,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5001,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5002,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5003,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5004,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 51,
          name: "Точний постріл",
          type: "active",
              img: "../../img/heroes/heroesList/yula/efectImg/efectThree.jpg",
          description: "Прицільний постріл з 100% шансом критичного удару.",
          shortDesc: "Гарантований кріт",
          damage: 40,
          critChance: 100,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5101,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5102,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5103,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5104,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 52,
          name: "Дощ стріл",
          type: "active",
            img: "../../img/heroes/heroesList/yula/efectImg/efectFour.jpg",
          description: "Масовий обстріл області 3x3 клітинки, завдає шкоди всім ворогам у зоні.",
          shortDesc: "Масова атака",
          damage: 20,
          areaSize: 3,
          cooldown: 5,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5201,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5202,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5203,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5204,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
    
      // Здібності для Леон (Лицар)
      dasha: [
        {
          id: 53,
          name: "Щит захисника",
          type: "active",
              img: "../../img/heroes/heroesList/dasha/efectImg/efectOne.jpg",
          description: "Піднімає щит, збільшуючи броню на 50% на 2 ходи.",
          shortDesc: "+50% броні",
          armorBoost: 50,
          duration: 2,
          cooldown: 3,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5301,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5302,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5303,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5304,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 54,
          name: "Провокація",
          type: "active",
            img: "../../img/heroes/heroesList/dasha/efectImg/efectTwo.jpg",
          description: "Змушує ворогів у радіусі 2 клітинок атакувати лише Леона протягом 1 ходу.",
          shortDesc: "Приваблює ворогів",
          radius: 2,
          duration: 1,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5401,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5402,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5403,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5404,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 55,
          name: "Могутній удар",
          type: "active",
              img: "../../img/heroes/heroesList/dasha/efectImg/efectThree.jpg",
          description: "Потужний удар мечем, що завдає 200% шкоди та відкидає ворога на 1 клітинку.",
          shortDesc: "200% шкоди + відкидання",
          damageMultiplier: 2,
          knockback: 1,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5501,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5502,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5503,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5504,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 56,
          name: "Останній рубіж",
          type: "active",
            img: "../../img/heroes/heroesList/dasha/efectImg/efectFour.jpg",
          description: "Якщо HP падає нижче 30%, автоматично відновлює 40% HP. Спрацьовує 1 раз за бій.",
          shortDesc: "Автовідновлення при 30% HP",
          hpThreshold: 30,
          healPercent: 40,
          usesPerBattle: 1,
          cooldown: 0,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5601,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5602,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5603,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5604,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ],
    
      // Здібності для Міра (Маг)
      vlada: [
        {
          id: 57,
          name: "Вогняна куля",
          type: "active",
              img: "../../img/heroes/heroesList/vlada/efectImg/efectOne.jpg",
          description: "Запускає вогняну кулю, що завдає магічної шкоди та підпалює ціль на 2 ходи.",
          shortDesc: "Магічна шкода + підпал",
          damage: 30,
          burnDuration: 2,
          burnDamage: 8,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5701,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5702,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5703,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5704,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 58,
          name: "Благословення",
          type: "active",
            img: "../../img/heroes/heroesList/vlada/efectImg/efectTwo.jpg",
          description: "Посилює союзника, збільшуючи його атаку на 30% на 3 ходи.",
          shortDesc: "+30% атаки союзнику",
          attackBoost: 30,
          duration: 3,
          cooldown: 3,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5801,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5802,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5803,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5804,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 59,
          name: "Крижаний шип",
          type: "active",
              img: "../../img/heroes/heroesList/vlada/efectImg/efectThree.jpg",
          description: "Випускає крижаний шип, що завдає шкоди та сповільнює ворога на 1 хід (крок -1).",
          shortDesc: "Шкода + сповільнення",
          damage: 25,
          slowDuration: 1,
          slowAmount: 1,
          cooldown: 2,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 5901,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 5902,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 5903,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 5904,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        },
        {
          id: 60,
          name: "Ланцюгова блискавка",
          type: "active",
            img: "../../img/heroes/heroesList/vlada/efectImg/efectFour.jpg",
          description: "Блискавка, що вражає ціль та стрибає на 2 інших найближчих ворогів зі зменшеною шкодою.",
          shortDesc: "Атакує 3 ворогів ланцюгом",
          damage: 35,
          chainTargets: 2,
          chainDamageReduction: 30,
          cooldown: 4,
          maxLevel: 4,     // Максимальний рівень
          // Параметри для кожного рівня
        levels: [
          // Рівень 1 (базовий)
          {
            levelId: 6001,
            level: 1,
            damage: 25,
            poisonDuration: 3,
            poisonDamage: 5,
            cooldown: 2,
            upgradeCost: 500 // Вартість покращення до наступного рівня (золото)
          },
          // Рівень 2
          {
            levelId: 6002,
            level: 2,
            damage: 35,           // +10 шкоди
            poisonDuration: 4,    // +1 хід отрути
            poisonDamage: 8,      // +3 шкоди від отрути
            cooldown: 2,
            upgradeCost: 1000
          },
          // Рівень 3
          {
            levelId: 6003,
            level: 3,
            damage: 50,           // +15 шкоди
            poisonDuration: 5,    // +1 хід отрути
            poisonDamage: 12,     // +4 шкоди від отрути
            cooldown: 1,          // -1 до перезарядки
            upgradeCost: 2000
          },
          // Рівень 4 (максимальний)
          {
            levelId: 6004,
            level: 4,
            damage: 70,           // +20 шкоди
            poisonDuration: 6,    // +1 хід отрути
            poisonDamage: 18,     // +6 шкоди від отрути
            cooldown: 1,
            upgradeCost: null     // Немає наступного рівня
          }
        ]
        }
      ]
  };
  
  // Функція для отримання здібностей героя за ім'ям
  window.getHeroAbilities = function(heroName) {
    const abilityMap = {
      "Артеміс": heroesAbilities.artemis,
      "Леон": heroesAbilities.leon,
      "Міра": heroesAbilities.mira,
      "Дімон": heroesAbilities.dimon,
      "Саня": heroesAbilities.sanya,
      "Льоня": heroesAbilities.lonya,
      "Вася": heroesAbilities.vasya,
      "Петро": heroesAbilities.petro,
      "Рома": heroesAbilities.roma,
      "Максім": heroesAbilities.maxim,
      "Люда": heroesAbilities.luda,
      "Марина": heroesAbilities.maryna,
      "Юля": heroesAbilities.yula,
      "Даша": heroesAbilities.dasha,
      "Влада": heroesAbilities.vlada
    };
    return abilityMap[heroName] || [];
  };
  
  console.log("Здібності героїв завантажено");