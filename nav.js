/* 手機版導覽列可左右滑動：載入時把目前所在的標籤捲到看得見的位置 */
(function(){
  var n=document.querySelector('.tabs');
  var a=n&&n.querySelector('.tab[aria-current]');
  if(a)n.scrollLeft=a.offsetLeft-(n.clientWidth-a.offsetWidth)/2;
})();
