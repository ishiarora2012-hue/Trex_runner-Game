var PLAY=1;
var END=0;
var gameState= PLAY;
var trex ,trex_running, trex_collided;
var ground,invisibleGround,groundImage;
var obstacle1,obstacle2, obstacle3, obstacle4, obstacle5, obstacle6;
var cloudImage;
var score=0; 
var gameOverImage, restarting;
var jumpSound, checkPointSound, dieSound; 
function preload(){
  trex_running= loadAnimation("trex1.png","trex3.png","trex4.png");
  groundImage=loadImage("ground2.png");
  trex_collided= loadImage("trex_collided.png");
  cloudImage= loadImage("cloud.png");  
  obstacle1= loadImage("obstacle1.png");
   obstacle2= loadImage("obstacle2.png");
    obstacle3= loadImage("obstacle3.png");
     obstacle4= loadImage("obstacle4.png");
      obstacle5= loadImage("obstacle5.png");
       obstacle6= loadImage("obstacle6.png");
    restarting=loadImage("restart.png");
  gameOverImage= loadImage("gameOver.png");
  jumpSound=loadSound("jump.mp3");
  checkPointSound=loadSound("checkPoint.mp3");
  dieSound=loadSound("die.mp3");
}
 
function setup(){
  createCanvas(650,631)
  
  //create a trex sprite
  trex= createSprite(50,160,20,50);
  trex.addAnimation("running",trex_running);
  trex.addAnimation("collided",trex_collided); 
  //create edges
  egdes= createEdgeSprites();
  //adding scale and position to trex
  trex.scale=0.6;
  trex.x=50;
  //showing the y position of trex
  //console.log(trex.y);

  // create ground sprite
  ground= createSprite(200,180,600,20);
  ground.addImage("ground", groundImage);
  ground.x= ground.width/2
  //create invisable ground 
  invisibleGround= createSprite(200,190,600,10);
  invisibleGround.visible=false;

  // create game over sprite 
  gameOver= createSprite(300,100);
  gameOver.addImage(gameOverImage);
  gameOver.scale=0.5; 
  // make a restart sprite 
  restart=createSprite(300,140);
  restart.addImage(restarting)
  restart.scale= 0.6; 

  //genrate random numbers
  var rand= Math.round(random(1,1000));
  console.log(rand);

  //create obstacle and cloud groups 
obstacleGroup= new Group();
cloudGroup = new Group(); 

// make collierd radius for the trex
trex.setCollider("circle",0,0,40);

//trex.debug=true;
}

function draw(){
  background("pink");
  //adding score to the screen
  text("Score: "+ score,550,50);

  if(gameState==PLAY){
    // making gameOver and restart invisble 
    gameOver.visible=false; 
    restart.visible= false;
    // move the ground( 
    ground.velocityX=-(4+3*score/100);
    // scoring
    score=score+Math.round(frameCount/60);
     // to make the ground continuous 
  if(ground.x<0){
  ground.x=ground.width/2;
  ground.depth=trex.depth;
  trex.depth=trex.depth+1;
  }

   //make the trex move using space key
  if(keyDown("space") && trex.y>=100){
  trex.velocityY=-10;
  jumpSound.play();

  
  }

   //add the effect of gravity 
  trex.velocityY+=0.8;
  // spawn clouds 
  spawnClouds();  
  //spawn obstacles on the ground
  spawnObstacles();
  
  // obstacle touching trex 
  if(obstacleGroup.isTouching(trex)){
   // trex.velocityY= -12
    gameState=END;
    dieSound.play(); 
    gameOver.visible= true;
    restart.visible= true;  
  }
  }
  else if(gameState==END){
   // stop the groud
   ground.velocityX=0;

    // change the trex animation
    trex.changeAnimation("collided",trex_collided);
    // setLife time of the game objects 
    obstacleGroup.setLifetimeEach(-1); 
    cloudGroup.setLifetimeEach(-1);
     obstacleGroup.setVelocityXEach(0);
    cloudGroup.setVelocityXEach(0); 
  }


  drawSprites();

  //trex colliding with ground
  trex.collide(invisibleGround);
  
  //console.log(ground.x);
 
 if(mousePressedOver(restart)){
  reset();

}
}

//function to reset 
function reset(){
  gameState= PLAY;
  gameOver.visible= false;
  restart.visible= false;
  obstacleGroup.destroyEach();
  cloudGroup.destroyEach();
  trex.changeAnimation("running",trex_running);
}

// fuction to spawn the clouds 
function spawnClouds(){
if(frameCount%60==0){
cloud=createSprite(600,100,40,15);
cloud.addImage(cloudImage);
cloud.velocityX=-3;
cloud.scale=0.5;
cloud.y= Math.round(random(10,60));

//asging lifetime to a variable
cloud.liftime=200; 

// adjusting the depth 
console.log(trex.depth);
console.log(cloud.depth);
console.log(ground.depth);
cloud.depth=trex.depth;
trex.depth=trex.depth+1;

// add the cloud to cloud group 
cloudGroup.add(cloud);
}
} 

//function to spawn obstacles
function spawnObstacles(){
  if(frameCount%60==0){
  var obstacle=createSprite(600,165,10,400);
  obstacle.velocityX=-(6+score/100);

  // generate random obstacles
  var rand= Math.round(random(1,6));
  switch(rand){
    case 1 :
      obstacle.addImage(obstacle1);
      break;
    case 2 :
      obstacle.addImage(obstacle2);
      break;
    case 3 :
      obstacle.addImage(obstacle3);
      break;
    case 4 :
      obstacle.addImage(obstacle4);
      break;
    case 5 :
      obstacle.addImage(obstacle5);
      break;
    case 6 :
      obstacle.addImage(obstacle6);
      break;
    default:
      break;
  }

  // asign scale and lifetime to the obstacle
  obstacle.scale=0.5;
  obstacle.lifetime=300;

  // add each obstacle to obstacle group 
  obstacleGroup.add(obstacle);

  }
}