// HERO ANIMATION
gsap.to(".hero",{
  opacity:1,
  y:0,
  duration:1.8,
  ease:"power3.out"
});

// ELEMENTS
const envelope = document.getElementById("envelope");
const flap = document.getElementById("flap");
const seal = document.getElementById("seal");
const letter = document.getElementById("letter");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let opened = false;
let musicPlaying = false;

// OPEN ENVELOPE
envelope.addEventListener("click",()=>{

  if(opened) return;

  opened = true;

  // PLAY MUSIC
  bgMusic.play();
  musicPlaying = true;
  musicBtn.innerHTML = "❚❚";

  // ANIMATION
  gsap.to(seal,{
    opacity:0,
    scale:0,
    duration:.5
  });

  gsap.to(flap,{
    rotationX:-180,
    duration:1.5,
    ease:"power4.inOut"
  });

  gsap.to(letter,{
    opacity:1,
    y:-180,
    duration:1.8,
    delay:.4,
    ease:"power4.out"
  });

  gsap.from(".letter-content > *",{
    opacity:0,
    y:25,
    stagger:.18,
    duration:1.2,
    delay:1,
    ease:"power3.out"
  });

});

// MUSIC BUTTON
musicBtn.addEventListener("click",()=>{

  if(musicPlaying){

    bgMusic.pause();
    musicBtn.innerHTML = "♫";

  }else{

    bgMusic.play();
    musicBtn.innerHTML = "❚❚";

  }

  musicPlaying = !musicPlaying;

});

// PARTICLES
tsParticles.load("tsparticles",{

  fullScreen:false,

  particles:{

    number:{
      value:20
    },

    color:{
      value:["#d8a6a6","#f2cccc","#c58a8a"]
    },

    shape:{
      type:["circle","char"],

      options:{
        char:{
          value:["❀","♥","✦"],
          font:"Verdana"
        }
      }
    },

    opacity:{
      value:0.4
    },

    size:{
      value:{
        min:6,
        max:16
      }
    },

    move:{
      enable:true,
      speed:1,
      direction:"bottom",

      outModes:{
        default:"out"
      }
    }

  },

  background:{
    color:"transparent"
  }

});