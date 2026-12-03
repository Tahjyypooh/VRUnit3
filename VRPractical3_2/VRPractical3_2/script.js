let scene;

let spongebobTemplate;
let spongebob;
window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  spongebobTemplate = document.querySelector("#spongebob");
  spongebob = new Spongebob(0,1,-10);

      
  loop();
})

function loop(){
spongebob.fly();
    
  window.requestAnimationFrame(loop);
}