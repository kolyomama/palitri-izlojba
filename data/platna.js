/* =========================================================
   ГАЛЕРИЯ: ОРИГИНАЛИ НА ПЛАТНО
   Всеки ред е една творба, в реда, в който се показва на сайта.
   Попълва се между кавичките:
     num:    номер в каталога (показва се в големия изглед)
     title:  "Заглавие"      (без кавички „“ - слагат се автоматично)
     author: "Име Фамилия"
     age:    "18"            (само число - на сайта излиза „18 г.“)
     size:   "50х70 см."
     tech:   "акрил"
     price:  "200 €"         (по желание - само ако цената е различна от тази на галерията)
   За английската версия:
     title_en:  "English title"
     author_en: "Name Surname" (на латиница)
   Техниката и размерът се превеждат автоматично.
   "???" или празно = няма данни, на сайта това поле не се показва.
   Текстът след // е само бележка (оригиналното име на файла), на сайта не се вижда.
   ========================================================= */
var GALLERY = {
  title: "Оригинали на платно",
  title_en: "Originals on Canvas",
  folder: "platna",                 // папка със снимките: images/platna/
  price: "150 €",
  priceLabel: "Цена на картина",
  priceLabel_en: "Price per painting",
  buyLabel: "Купи тази картина",
  buyLabel_en: "Buy this painting",
  artworks: [
    { file:"01.jpg", num:"1", title:"Алегория по Бугаро", author:"Мишел Димитрова", title_en:"Allegory after Bouguereau", author_en:"Mishel Dimitrova", age:"18", size:"100х70 см.", tech:"масло", price:"200 €", ar:0.711 }, // 1_Алегория по Бугаро_Мишел Димитрова_18_100Х70_масло.jpeg
    { file:"02.jpg", num:"2", title:"Русал", author:"Пресиян Стефанов", title_en:"Merman", author_en:"Presiyan Stefanov", age:"18", size:"50х70 см.", tech:"акрил", ar:0.679 }, // 2_Русал_Пресиян Стефанов_18_50х70_акрил.jpg
    { file:"03.jpg", num:"3", title:"Разпад", author:"Деница Младенова", title_en:"Decay", author_en:"Denitsa Mladenova", age:"18", size:"100х70 см.", tech:"акрил", price:"200 €", ar:0.7 }, // 3_Разпад_Деница Младенова_18_100х70_акрил.JPG
    { file:"04.jpg", num:"4", title:"???", author:"Мишел Димитрова", title_en:"???", author_en:"Mishel Dimitrova", age:"19", size:"50х70 см.", tech:"масло", ar:0.67 }, // 4_ХХХ - Мишел Димитрова_19_50х70_масло.jpg
    { file:"05.jpg", num:"5", title:"Море", author:"Деница Младенова", title_en:"Sea", author_en:"Denitsa Mladenova", age:"16", size:"70х50 см.", tech:"акрил", ar:1.384 }, // 5_Море - Деница Младенова_16_70х50_акрил.JPG
    { file:"06.jpg", num:"6", title:"Театър", author:"Деница Младенова и Таня Николова", title_en:"Theatre", author_en:"Denitsa Mladenova and Tanya Nikolova", age:"16", size:"100х70 см.", tech:"акрил", price:"200 €", ar:1.433 }, // 5_Театър_Деница Младенова и Таня Николова_16 г._100х70_акрил.jpeg
    { file:"07.jpg", num:"7", title:"Котката По", author:"Елена Мазнева", title_en:"Po the Cat", author_en:"Elena Mazneva", age:"21", size:"50х70 см.", tech:"акрил", ar:0.701 }, // 6_Котката По - Елена Мазнева_21_50х70_акрил.jpg
    { file:"08.jpg", num:"8", title:"В основата на всичко", author:"Александра Тодорова", title_en:"At the Root of Everything", author_en:"Aleksandra Todorova", age:"17", size:"50х70 см.", tech:"акрил", ar:0.708 }, // 7_В основата на всичко - Александра Тодорова_17_50х70_акрил.JPG
    { file:"09.jpg", num:"9", title:"Приятели", author:"Слави Николов", title_en:"Friends", author_en:"Slavi Nikolov", age:"17", size:"70х50 см.", tech:"акрил", ar:1.473 }, // 8_Приятели - Слави Николов_17_70х50_акрил.jpg
    { file:"10.jpg", num:"10", title:"Началото", author:"Иванина Николова", title_en:"The Beginning", author_en:"Ivanina Nikolova", age:"16", size:"50х70 см.", tech:"акрил", ar:0.684 }, // 9_Началото - Иванина Николова_16_50х70_акрил.jpg
    { file:"11.jpg", num:"11", title:"Влечение", author:"Иванина Николова", title_en:"Attraction", author_en:"Ivanina Nikolova", age:"17", size:"70х50 см.", tech:"акрил", ar:1.403 }, // 10_Влечение - Иванина Николова_17_70х50_акрил.png
    { file:"12.jpg", num:"12", title:"Без повече славеи", author:"Теодора Лозева", title_en:"No More Nightingales", author_en:"Teodora Lozeva", age:"18", size:"50х70 см.", tech:"акрил", ar:0.721 }, // 11_Без повече славеи - Теодора Лозева_18_50х70_акрил.jpg
    { file:"13.jpg", num:"13", title:"Танцьори", author:"Емма Георгиева", title_en:"Dancers", author_en:"Emma Georgieva", age:"17", size:"50х70 см.", tech:"акрил", ar:0.704 }, // 12_Танцьори - Емма Георгиева_17_50х70_акрил.jpg
    { file:"14.jpg", num:"14", title:"Долинари", author:"Недислав Толев", title_en:"Dolinari", author_en:"Nedislav Tolev", age:"17", size:"50х70 см.", tech:"акрил", ar:0.701 }, // 13_Долинари - Недислав Толев_17_50х70_акрил.jpg
    { file:"15.jpg", num:"15", title:"Оазис", author:"Лора Караиванова", title_en:"Oasis", author_en:"Lora Karaivanova", age:"15", size:"70х50 см.", tech:"акрил", ar:1.381 }, // 14_Оазис - Лора Караиванова_15_70х50_акрил.JPG
    { file:"16.jpg", num:"16", title:"Подводна градина", author:"Ивана-Мария Панайотова", title_en:"Underwater Garden", author_en:"Ivana-Maria Panayotova", age:"14", size:"50х70 см.", tech:"акрил", ar:0.68 }, // 15_Подводна градина - Ивана-Мария Панайотова_14_50х70_акрил.jpg
    { file:"17.jpg", num:"17", title:"Пътуване", author:"Весела Ефремова", title_en:"Journey", author_en:"Vesela Efremova", age:"15", size:"50х70 см.", tech:"акрил", ar:0.714 }, // 16_Пътуване - Весела Ефремова_15_50х70_акрил.JPG
    { file:"18.jpg", num:"18", title:"Сенатът и народът на Рим", author:"Лора Караиванова", title_en:"The Senate and People of Rome", author_en:"Lora Karaivanova", age:"16", size:"70х50 см.", tech:"акрил", ar:1.442 }, // 17_Сенатът и народът на Рим - Лора Караиванова_16_70х50_акрил.jpg
    { file:"19.jpg", num:"19", title:"Без заглавие", author:"Елена Мазнева", title_en:"Untitled", author_en:"Elena Mazneva", age:"", size:"70х100 см.", tech:"въглен", price:"200 €", ar:0.669 }, // 18_Без заглавие - Елена Мазнева_70х100_въглен.jpg
    { file:"20.jpg", num:"20", title:"Аметист", author:"Марина Стоева", title_en:"Amethyst", author_en:"Marina Stoeva", age:"17", size:"50х70 см.", tech:"акрил", ar:0.708 }, // 19_Аметист - Марина Стоева_17_50х70_акрил.jpeg
    { file:"21.jpg", num:"22", title:"Без заглавие", author:"Ния Рунчева", title_en:"Untitled", author_en:"Nia Runcheva", age:"18", size:"70х50 см.", tech:"акрил", ar:1.457 }, // 20_Без заглавие_Ния Рунчева_18_70х50_акрил.jpg
    { file:"22.jpg", num:"23", title:"Аристократка с ягоди", author:"Деница Младенова", title_en:"Aristocrat with Strawberries", author_en:"Denitsa Mladenova", age:"15", size:"70х50 см.", tech:"акрил", ar:1.362 }, // 21_Аристократка с ягоди_Деница Младенова_15_70х50_акрил.jpg
    { file:"23.jpg", num:"24", title:"Клуб „Крилат Нектар”", author:"Габриела Гинева", title_en:"Club “Winged Nectar”", author_en:"Gabriela Gineva", age:"20", size:"70х50 см.", tech:"акрил", ar:1.425 }, // 22_Клуб „Крилат Нектар” - Габриела Гинева_20_70х50_акрил.jpg
    { file:"24.jpg", num:"25", title:"Падналият рицар", author:"Атанас Гьонев", title_en:"The Fallen Knight", author_en:"Atanas Gyonev", age:"16", size:"70х50 см.", tech:"акрил", ar:1.461 }, // 23_Падналият рицар - Атанас Гьонев_16_70х50_акрил.jpg
    { file:"25.jpg", num:"26", title:"Дезинтеграция", author:"Таня Николова", title_en:"Disintegration", author_en:"Tanya Nikolova", age:"16", size:"70х50 см.", tech:"акрил", ar:1.48 }, // 24_Дезинтеграция - Таня Николова_16_70х50_акрил.JPG
    { file:"26.jpg", num:"27", title:"Без заглавие", author:"Аделина", title_en:"Untitled", author_en:"Adelina", age:"17", size:"50х70 см.", tech:"акрил", ar:0.677 }, // 25_Без заглавие - Аделина_17_50х70_акрил.jpg
    { file:"27.jpg", num:"28", title:"Експлозия", author:"Недислав Толев", title_en:"Explosion", author_en:"Nedislav Tolev", age:"16", size:"70х50 см.", tech:"акрил", ar:1.478 }, // 26_Експлозия - Недислав Толев_16_70х50_акрил.jpg
    { file:"28.jpg", num:"29", title:"Среща със себе си", author:"Таня Николова", title_en:"Meeting Myself", author_en:"Tanya Nikolova", age:"16", size:"50х70 см.", tech:"акрил", ar:0.717 }, // 27_Среща със себе си - Таня Николова_16_50х70_акрил.JPG
    { file:"29.jpg", num:"30", title:"Емоции", author:"Иванина Николова", title_en:"Emotions", author_en:"Ivanina Nikolova", age:"16", size:"50х70 см.", tech:"акрил", ar:1.41 }, // 28_Емоции_Иванина Николова_16_50х70_акрил.jpeg
    { file:"30.jpg", num:"31", title:"Слънчогледи", author:"Виолета Перегуда", title_en:"Sunflowers", author_en:"Violeta Pereguda", age:"15", size:"50х70 см.", tech:"масло", ar:0.703 }, // 29_Слънчогледи - Виолета Перегуда_15_50х70_масло.JPG
    { file:"31.jpg", num:"32", title:"Среща на миналото и настоящето в безкрайността", author:"Сияна Васелич", title_en:"Past and Present Meeting in Infinity", author_en:"Siyana Vaselich", age:"18", size:"70х50 см.", tech:"акрил", ar:1.408 }, // 30_Среща на миналото и настоящето в безкрайността - Сияна Васелич_18_70х50_акрил.JPG
  ]
};
