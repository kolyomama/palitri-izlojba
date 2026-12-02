/* =========================================================
   ГАЛЕРИЯ: ПРИНТОВЕ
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
  title: "Принтове",
  title_en: "Prints",
  folder: "printove",                 // папка със снимките: images/printove/
  price: "70 €",
  priceLabel: "Цена на принт",
  priceLabel_en: "Price per print",
  buyLabel: "Купи този принт",
  buyLabel_en: "Buy this print",
  // изречението под цената и в големия изглед
  note: "Харесахте принт и искате да научите повече за автора, размера и техниката? Пишете ни на <a href=\"mailto:info@centerfortalents.bg\">info@centerfortalents.bg</a>.",
  note_en: "Like a print and want to know more about the artist, size and technique? Write to us at <a href=\"mailto:info@centerfortalents.bg\">info@centerfortalents.bg</a>.",
  artworks: [
    { file:"01.jpg", num:"1", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.704 }, // 1.jpg
    { file:"02.jpg", num:"2", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.452 }, // 2.jpg
    { file:"03.jpg", num:"3", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.701 }, // 3.jpg
    { file:"04.jpg", num:"4", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.479 }, // 4.jpg
    { file:"05.jpg", num:"5", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.423 }, // 5.jpg
    { file:"06.jpg", num:"6", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.428 }, // 6.jpg
    { file:"07.jpg", num:"7", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.712 }, // 7.jpg
    { file:"08.jpg", num:"8", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.69 }, // 8.jpg
    { file:"09.jpg", num:"9", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.474 }, // 9.jpg
    { file:"10.jpg", num:"10", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.701 }, // 10.jpg
    { file:"11.jpg", num:"11", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.699 }, // 11.jpg
    { file:"12.jpg", num:"12", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.73 }, // 12.jpg
    { file:"13.jpg", num:"13", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.683 }, // 13.jpg
    { file:"14.jpg", num:"14", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.71 }, // 14.jpg
    { file:"15.jpg", num:"15", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.693 }, // 15.jpg
    { file:"16.jpg", num:"16", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.669 }, // 16.jpg
    { file:"17.jpg", num:"17", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.721 }, // 17.jpg
    { file:"18.jpg", num:"18", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.717 }, // 18.JPG
    { file:"19.jpg", num:"19", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.691 }, // 19.jpg
    { file:"20.jpg", num:"20", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.702 }, // 20.jpg
    { file:"21.jpg", num:"21", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.708 }, // 21.jpg
    { file:"22.jpg", num:"22", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.446 }, // 22.jpg
    { file:"23.jpg", num:"23", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.715 }, // 23.jpg
    { file:"24.jpg", num:"24", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.688 }, // 24.jpg
    { file:"25.jpg", num:"25", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.751 }, // 25.jpg
    { file:"26.jpg", num:"26", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.405 }, // 26.jpg
    { file:"27.jpg", num:"27", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.742 }, // 27.jpg
    { file:"28.jpg", num:"28", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.681 }, // 28.jpg
    { file:"29.jpg", num:"29", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.695 }, // 29.jpg
    { file:"30.jpg", num:"30", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.722 }, // 30.jpg
    { file:"31.jpg", num:"31", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.741 }, // 31.jpg
    { file:"32.jpg", num:"32", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.743 }, // 32.jpg
    { file:"33.jpg", num:"33", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.735 }, // 33.jpg
    { file:"34.jpg", num:"34", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.656 }, // 34.jpg
    { file:"35.jpg", num:"35", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.692 }, // 35.jpg
    { file:"36.jpg", num:"36", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.701 }, // 36.jpg
    { file:"37.jpg", num:"37", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.703 }, // 37.JPG
    { file:"38.jpg", num:"38", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.421 }, // 38.jpg
    { file:"39.jpg", num:"39", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.703 }, // 39.jpg
    { file:"40.jpg", num:"40", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.54 }, // 40.jpg
    { file:"41.jpg", num:"41", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.691 }, // 41.jpg
    { file:"42.jpg", num:"42", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.663 }, // 42.jpg
    { file:"43.jpg", num:"43", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.687 }, // 43.jpg
    { file:"44.jpg", num:"44", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.755 }, // 44.jpg
    { file:"45.jpg", num:"45", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.712 }, // 45.jpg
    { file:"46.jpg", num:"46", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.715 }, // 46.jpg
    { file:"47.jpg", num:"47", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.426 }, // 47.jpg
    { file:"48.jpg", num:"48", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.714 }, // 48.jpg
    { file:"49.jpg", num:"49", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.757 }, // 49.jpg
    { file:"50.jpg", num:"50", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.682 }, // 50.jpg
    { file:"51.jpg", num:"51", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.74 }, // 51.jpg
    { file:"52.jpg", num:"52", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.722 }, // 52.jpg
    { file:"53.jpg", num:"53", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.48 }, // 53.JPG
    { file:"54.jpg", num:"54", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.699 }, // 54.jpg
    { file:"55.jpg", num:"55", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.705 }, // 55.jpg
    { file:"56.jpg", num:"56", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.703 }, // 56.jpg
    { file:"57.jpg", num:"57", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.785 }, // 57.jpg
    { file:"58.jpg", num:"58", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.478 }, // 58.jpg
    { file:"59.jpg", num:"59", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.546 }, // 59.jpg
    { file:"60.jpg", num:"60", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.664 }, // 60.jpg
    { file:"61.jpg", num:"61", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.714 }, // 61.JPG
    { file:"62.jpg", num:"62", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.472 }, // 62.jpg
    { file:"63.jpg", num:"63", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.678 }, // 63.jpg
    { file:"64.jpg", num:"64", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.698 }, // 64.jpg
    { file:"65.jpg", num:"65", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.724 }, // 65.jpg
    { file:"66.jpg", num:"66", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.654 }, // 66.jpg
    { file:"67.jpg", num:"67", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.514 }, // 67.jpg
    { file:"68.jpg", num:"68", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.451 }, // 68.jpg
    { file:"69.jpg", num:"69", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.668 }, // 69.jpg
    { file:"70.jpg", num:"70", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.699 }, // 70.jpg
    { file:"71.jpg", num:"71", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.688 }, // 71.jpg
    { file:"72.jpg", num:"72", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.53 }, // 72.jpg
    { file:"73.jpg", num:"73", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.717 }, // 73.jpg
    { file:"74.jpg", num:"74", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.387 }, // 74.jpg
    { file:"75.jpg", num:"75", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.699 }, // 75.jpg
    { file:"76.jpg", num:"76", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.703 }, // 76.jpg
    { file:"77.jpg", num:"77", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.652 }, // 77.jpg
    { file:"78.jpg", num:"78", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.716 }, // 78.jpg
    { file:"79.jpg", num:"79", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.76 }, // 79.jpg
    { file:"80.jpg", num:"80", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.68 }, // 80.jpg
    { file:"81.jpg", num:"81", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.661 }, // 81.jpg
    { file:"82.jpg", num:"82", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.456 }, // 82.jpg
    { file:"83.jpg", num:"83", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.748 }, // 83.jpg
    { file:"84.jpg", num:"84", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.714 }, // 84.jpg
    { file:"85.jpg", num:"85", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.822 }, // 85.jpg
    { file:"86.jpg", num:"86", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:1.414 }, // 86.jpg
    { file:"87.jpg", num:"87", title:"???", author:"???", title_en:"???", author_en:"???", age:"", size:"", tech:"", ar:0.699 }, // 87.jpg
  ]
};
