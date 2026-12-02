/* Избор на език (BG/EN) - зарежда се най-рано, за да няма „премигване“. Не е нужно да се пипа. */
(function(){
  var l = null;
  try { var q = new URLSearchParams(location.search).get("lang"); if (q === "en" || q === "bg") l = q; } catch(e){}
  if (!l) { try { l = localStorage.getItem("palitri-lang"); } catch(e){} }
  if (l !== "en") l = "bg";
  try { localStorage.setItem("palitri-lang", l); } catch(e){}
  window.LANG = l;
  document.documentElement.lang = l;
})();
