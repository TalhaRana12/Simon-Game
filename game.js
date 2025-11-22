$(document).ready(function() {
var buttonColor = ["red","blue","green","yellow"];
var gamePattern = [];
var userClickedPattern = [];
var started=false;
var level =0;

$(document).keypress(function(){
    if(!started)
    {
        $("#level-title").text("Level " +level);
        nextSequence();
        started=true;
    }
});


$(".btn").click( function(){
    var userChosenColor = $(this).attr("id");
    
    userClickedPattern.push(userChosenColor);
    playSound(userChosenColor);
    animatePress(userChosenColor);
    checkAnswer(userClickedPattern.length-1);
});


function checkAnswer(currentLevel)
{
    if( gamePattern[currentLevel]== userClickedPattern[currentLevel])
    {
        console.log("sucess");

        if(gamePattern.length==userClickedPattern.length)
        {
            setTimeout(function(){
                nextSequence();
            },1000);
        }
    }
    else{
        playSound("wrong");
        $("body").addClass("game-over");
    
        setTimeout(function (){
            $("body").removeClass("game-over");
        },200);
        $("#level-title").text("Game Over, Press Any Key to Restart");
        startOver();

    }
}
function nextSequence() {
    userClickedPattern=[];
    level++;

    $("#level-title").text("Level "+level);
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColor[randomNumber];
    gamePattern.push(randomChosenColor);

    // flash animation
    $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
   
    playSound(randomChosenColor);
      
}


function playSound(name)
{
    var audio= new Audio ("sounds/"+name+".mp3");
    audio.play();
}

function animatePress(name)
{
    $("#"+name).addClass("pressed");
    
    setTimeout(function (){
        $("#"+name).removeClass("pressed");
    },100);
}

function startOver()
{
    level=0;
    started=false;
    gamePattern=[];
}
});