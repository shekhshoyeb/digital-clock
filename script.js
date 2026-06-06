function showTime(){

    let date = new Date();

    let hours = date.getHours();

    let minutes = date.getMinutes();

    let seconds = date.getSeconds();

    let session = "AM";

    if(hours >= 12){

        session = "PM";

    }

    if(hours > 12){

        hours = hours - 12;

    }

    if(hours == 0){

        hours = 12;

    }

    if(hours < 10){
        hours = "0" + hours;
    }

    if(minutes < 10){
        minutes = "0" + minutes;
    }

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    let currentTime = hours + ":" + minutes + ":" + seconds + " " + session;

    document.getElementById("time").innerHTML = currentTime;

    let today = new Date();

    let currentDate = today.toDateString();

    document.getElementById("date").innerHTML = currentDate;

    let days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    let dayName = days[date.getDay()];

    document.getElementById("day").innerHTML = dayName;

    let greeting = "";

    if(date.getHours() < 12){

        greeting = "Good Morning";

    }
    else if(date.getHours() < 18){

        greeting = "Good Afternoon";

    }
    else{

        greeting = "Good Evening";

    }

    document.getElementById("greeting").innerHTML = greeting;

}

setInterval(showTime, 1000);

function redTheme(){

    document.body.style.backgroundColor = "darkred";

    document.getElementById("time").style.color = "red";

}

function greenTheme(){

    document.body.style.backgroundColor = "darkgreen";

    document.getElementById("time").style.color = "lime";

}

function blueTheme(){

    document.body.style.backgroundColor = "darkblue";

    document.getElementById("time").style.color = "cyan";

}




function toggleMode(){

    if(document.body.style.backgroundColor == "white"){

        document.body.style.background = "black";

        document.getElementById("time").style.color = "cyan";

    }
    else{

        document.body.style.background = "white";

        document.getElementById("time").style.color = "black";

    }

}



let texts = [

    "Welcome Shoyeb",

    "Digital Clock Project",

    "JavaScript Project"

];

let index = 0;

function typingAnimation(){

    document.getElementById("typing").innerHTML = texts[index];

    index++;

    if(index >= texts.length){

        index = 0;

    }

}

setInterval(typingAnimation, 2000);





function playMusic(){

    let music = document.getElementById("song");

    music.play();

}


document.getElementById("weather").innerHTML =
"Akola : 44°C 🌦️";
