/* =========================================================
   ГАЛЕРИЯ: ОРИГИНАЛИ НА КАРТОН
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
  title: "Оригинали на картон",
  title_en: "Originals on Cardboard",
  folder: "karton",                 // папка със снимките: images/karton/
  price: "100 €",
  priceLabel: "Цена на картина",
  priceLabel_en: "Price per painting",
  buyLabel: "Купи тази картина",
  buyLabel_en: "Buy this painting",
  artworks: [
    { file:"01.jpg", num:"1", title:"Просветление", author:"Деница Младенова", title_en:"Illumination", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:0.679 }, // 1_Просветление_Деница Младенова.jpg
    { file:"02.jpg", num:"2", title:"Светлина", author:"Таня Красимирова", title_en:"Light", author_en:"Tanya Krasimirova", age:"", size:"", tech:"", ar:0.709 }, // 2_Светлина_Таня Красимирова.jpg
    { file:"03.jpg", num:"3", title:"Старият шут и поезията", author:"Деница Младенова", title_en:"The Old Jester and Poetry", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:0.733 }, // 3_Старият шут и поезията_Деница Младенова.jpg
    { file:"04.jpg", num:"4", title:"Пътеката към морето", author:"Таня Николова", title_en:"The Path to the Sea", author_en:"Tanya Nikolova", age:"", size:"", tech:"", ar:0.71 }, // 4_Пътеката към морето_Таня Николова.jpg
    { file:"05.jpg", num:"5", title:"Любовен маскарад", author:"Деница Младенова", title_en:"Masquerade of Love", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:0.74 }, // 5_Любовен маскарад_Деница Младенова.jpg
    { file:"06.jpg", num:"6", title:"Уют", author:"Алфия Галиуллина", title_en:"Cosiness", author_en:"Alfia Galiullina", age:"", size:"", tech:"", ar:0.692 }, // 6_Уют_Алфия Галиуллина.jpg
    { file:"07.jpg", num:"7", title:"Спомени", author:"Деница Младенова", title_en:"Memories", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:0.777 }, // 7_Спомени_Деница Младенова.jpg
    { file:"08.jpg", num:"8", title:"Зима", author:"Весела Ефремова", title_en:"Winter", author_en:"Vesela Efremova", age:"", size:"", tech:"", ar:0.702 }, // 8_Зима_Весела Ефремова.jpg
    { file:"09.jpg", num:"9", title:"Гълъбар", author:"Деница Младенова", title_en:"The Pigeon Keeper", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:0.797 }, // 9_Гълъбар_Деница Младенова.jpg
    { file:"10.jpg", num:"10", title:"Магьосникът", author:"Недислав Толев", title_en:"The Wizard", author_en:"Nedislav Tolev", age:"", size:"", tech:"", ar:0.713 }, // 10_Магьосникът_Недислав Толев.jpg
    { file:"11.jpg", num:"11", title:"Космическа дереализация", author:"Деница Младенова", title_en:"Cosmic Derealisation", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:0.726 }, // 11_Космическа дереализация_Деница Младенова.jpg
    { file:"12.jpg", num:"12", title:"Котката", author:"Даниел Георгиев", title_en:"The Cat", author_en:"Daniel Georgiev", age:"", size:"", tech:"", ar:0.701 }, // 12_Котката_Даниел Георгиев.jpg
    { file:"13.jpg", num:"13", title:"Диета", author:"Деница Младенова", title_en:"Diet", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:1.443 }, // 13_Диета_Деница Младенова.jpg
    { file:"14.jpg", num:"14", title:"Улов", author:"Александра Тодорова", title_en:"The Catch", author_en:"Aleksandra Todorova", age:"", size:"", tech:"", ar:1.405 }, // 14_Улов_Александра Тодорова.jpg
    { file:"15.jpg", num:"15", title:"В свои води", author:"Деница Младенова", title_en:"In Familiar Waters", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:1.394 }, // 15_В свои води_Деница Младенова.jpg
    { file:"16.jpg", num:"16", title:"???", author:"Деница Младенова", title_en:"???", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:1.394 }, // 16_ХХХ_Деница Младенова.jpg
    { file:"17.jpg", num:"17", title:"Братовчеди", author:"Деница Младенова", title_en:"Cousins", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:1.448 }, // 17_Братовчеди_Деница Младенова.jpg
    { file:"18.jpg", num:"18", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.413 }, // 18_ХХХ_ХХХ.jpg
    { file:"19.jpg", num:"19", title:"Трансформация", author:"Деница Младенова", title_en:"Transformation", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:1.431 }, // 19_Трансформация_Деница Младенова.jpg
    { file:"20.jpg", num:"21", title:"Водопад от сънища", author:"Деница Младенова", title_en:"Waterfall of Dreams", author_en:"Denitsa Mladenova", age:"", size:"", tech:"", ar:1.418 }, // 21_Водопад от сънища_Деница Младенова.jpg
    { file:"21.jpg", num:"22", title:"Пейзаж", author:"Ивайло Димов", title_en:"Landscape", author_en:"Ivaylo Dimov", age:"19", size:"50х35 см.", tech:"", ar:1.438 }, // 22_Пейзаж_Ивайло Димов_19_50х35.jpg
    { file:"22.jpg", num:"23", title:"Водни лилии", author:"Габриела Димитрова", title_en:"Water Lilies", author_en:"Gabriela Dimitrova", age:"16", size:"35х50 см.", tech:"", ar:0.69 }, // 23_Водни лилии_Габриела Димитрова_16_35х50.jpg
    { file:"23.jpg", num:"24", title:"По Ван Гог", author:"Недислав Толев", title_en:"After Van Gogh", author_en:"Nedislav Tolev", age:"17", size:"50х35 см.", tech:"", ar:1.452 }, // 24_По Ван Гог_Недислав Толев_17_50х35.jpg
    { file:"24.jpg", num:"25", title:"Водата е живот", author:"Алфия Галиуллина", title_en:"Water Is Life", author_en:"Alfia Galiullina", age:"14", size:"35х50 см.", tech:"", ar:0.678 }, // 25_Водата е живот_Алфия Галиуллина_14_35х50.jpg
    { file:"25.jpg", num:"26", title:"???", author:"Ани", title_en:"???", author_en:"Ani", age:"", size:"50х35 см.", tech:"", ar:1.436 }, // 26_ХХХ_Ани_ХХХ_50х35.jpg
    { file:"26.jpg", num:"27", title:"Интериор", author:"Александра Тодорова", title_en:"Interior", author_en:"Aleksandra Todorova", age:"", size:"", tech:"", ar:0.694 }, // 27_Интериор_Александра Тодорова.jpg
    { file:"27.jpg", num:"28", title:"Леопард", author:"Алфия Галиуллина", title_en:"Leopard", author_en:"Alfia Galiullina", age:"14", size:"35х50 см.", tech:"", ar:0.704 }, // 28_Леопард_Алфия Галиуллина_14_35х50.jpg
    { file:"28.jpg", num:"29", title:"Рисунка", author:"Пресиян Стефанов", title_en:"Drawing", author_en:"Presiyan Stefanov", age:"18", size:"35х50 см.", tech:"", ar:0.692 }, // 29_Рисунка_Пресиян Стефанов_18_35х50.jpg
    { file:"29.jpg", num:"30", title:"Европа", author:"Анна Рикова", title_en:"Europa", author_en:"Anna Rikova", age:"17", size:"50х35 см.", tech:"", ar:1.429 }, // 30_Европа_Анна Рикова_17_50х35.jpg
    { file:"30.jpg", num:"31", title:"Белоградчишките скали", author:"Габриела Димитрова", title_en:"The Belogradchik Rocks", author_en:"Gabriela Dimitrova", age:"16", size:"50х35 см.", tech:"", ar:1.452 }, // 31_Белоградчишките скали_Габриела Димитрова_16_50х35.jpg
    { file:"31.jpg", num:"32", title:"Европа", author:"Александра", title_en:"Europa", author_en:"Aleksandra", age:"17", size:"35х50 см.", tech:"", ar:0.693 }, // 32_Европа_Александра_17_35х50.jpg
    { file:"32.jpg", num:"33", title:"Усмивка", author:"Ида Перчемлиева", title_en:"Smile", author_en:"Ida Perchemlieva", age:"13", size:"35х50 см.", tech:"", ar:0.705 }, // 33_Усмивка_Ида Перчемлиева_13_35х50.jpg
    { file:"33.jpg", num:"34", title:"На прозореца", author:"Лидия Цветкова", title_en:"At the Window", author_en:"Lidia Tsvetkova", age:"18", size:"35х50 см.", tech:"", ar:0.701 }, // 34_На прозореца_Лидия Цветкова_18_35х50.jpg
    { file:"34.jpg", num:"35", title:"Артемида", author:"Калоян Йорданов", title_en:"Artemis", author_en:"Kaloyan Yordanov", age:"17", size:"35х50 см.", tech:"", ar:0.719 }, // 35_Артемида_Калоян Йорданов_17_35х50.jpg
    { file:"35.jpg", num:"36", title:"Фентъзи", author:"Слави Николов", title_en:"Fantasy", author_en:"Slavi Nikolov", age:"16", size:"20х30 см.", tech:"", ar:0.698 }, // 36_Фентъзи_Слави Николов_16_20х30.jpg
    { file:"36.jpg", num:"37", title:"Триптих", author:"Слави Николов", title_en:"Triptych", author_en:"Slavi Nikolov", age:"16", size:"20х15 см. (троен принт)", tech:"", ar:0.677 }, // 37_Триптих_Слави Николов_16_20х15 (троен принт).jpg
    { file:"37.jpg", num:"38", title:"Природа III и Морско конче", author:"Слави Николов", title_en:"Nature III and Seahorse", author_en:"Slavi Nikolov", age:"16", size:"20х15 см. (двоен принт)", tech:"", ar:0.75 }, // 38_Природа III и Морско конче_Слави Николов_16_20х15 (двоен принт).jpg
    { file:"38.jpg", num:"39", title:"Проект за корица на сборник", author:"Групова работа", title_en:"Design for an Anthology Cover", author_en:"Group work", age:"", size:"35х50 см.", tech:"", ar:0.712 }, // 39_Проект за корица на сборник_Групова работа_35х50.jpg
    { file:"39.jpg", num:"40", title:"Мария", author:"Таня Николова", title_en:"Maria", author_en:"Tanya Nikolova", age:"15", size:"35х50 см.", tech:"", ar:0.705 }, // 40_Мария_Таня Николова_15_35х50.jpg
    { file:"40.jpg", num:"41", title:"Куклена къща", author:"Александра", title_en:"Doll's House", author_en:"Aleksandra", age:"17", size:"50х35 см.", tech:"", ar:1.403 }, // 41_Куклена къща_Александра_17_50х35.jpg
    { file:"41.jpg", num:"42", title:"Просвещение", author:"Елисавета Ларионова", title_en:"Enlightenment", author_en:"Elisaveta Larionova", age:"17", size:"35х50 см.", tech:"", ar:0.701 }, // 42_Просвещение_Елисавета Ларионова_17_35х50.jpg
    { file:"42.jpg", num:"43", title:"Зима", author:"Юлия Синюгина", title_en:"Winter", author_en:"Yulia Sinyugina", age:"18", size:"35х50 см.", tech:"", ar:0.709 }, // 43_Зима_Юлия Синюгина_18_35х50.jpg
    { file:"43.jpg", num:"44", title:"Моята сиамка", author:"Алфия Галиуллина", title_en:"My Siamese Cat", author_en:"Alfia Galiullina", age:"14", size:"35х50 см.", tech:"", ar:0.693 }, // 44_Моята сиамка_Алфия Галиуллина_14_35х50.jpg
    { file:"44.jpg", num:"45", title:"Шонбрун", author:"Алфия Галиуллина", title_en:"Schönbrunn", author_en:"Alfia Galiullina", age:"14", size:"35х50 см.", tech:"", ar:0.695 }, // 45_Шонбрун_Алфия Галиуллина_14_35х50.jpg
    { file:"45.jpg", num:"46", title:"???", author:"Емилия Байчева", title_en:"???", author_en:"Emilia Baycheva", age:"", size:"35х50 см.", tech:"", ar:0.715 }, // 46_ХХХ_Емилия Байчева_ХХХ_35х50.jpg
    { file:"46.jpg", num:"47", title:"Европа", author:"Валерия Николова", title_en:"Europa", author_en:"Valeria Nikolova", age:"16", size:"50х35 см.", tech:"", ar:1.403 }, // 47_Европа_Валерия Николова_16_50х35.jpg
    { file:"47.jpg", num:"48", title:"Любимка", author:"Даниел Георгиев", title_en:"Darling", author_en:"Daniel Georgiev", age:"", size:"", tech:"", ar:0.719 }, // 48_Любимка_Даниел Георгиев.jpg
    { file:"48.jpg", num:"49", title:"Пейзаж", author:"Анна Рикова", title_en:"Landscape", author_en:"Anna Rikova", age:"", size:"", tech:"", ar:0.698 }, // 49_Пейзаж_Анна Рикова.jpg
    { file:"49.jpg", num:"50", title:"Без заглавие", author:"Емма Георгиева", title_en:"Untitled", author_en:"Emma Georgieva", age:"17", size:"35х50 см.", tech:"", ar:0.697 }, // 50_Без заглавие_Емма Георгиева_17_35х50.jpg
    { file:"50.jpg", num:"51", title:"Любов далече от дома", author:"Александър Сивков", title_en:"Love Far from Home", author_en:"Aleksandar Sivkov", age:"", size:"50х70 см.", tech:"молив", ar:0.716 }, // 51_Любов далече от дома_Александър Сивков_ХХХ_50х70_молив.jpg
  ]
};
