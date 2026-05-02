const output = document.getElementById("output");

function speak(text){
    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.volume = 1;
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}

function startListening(){
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.start();

    output.innerHTML = "Listening...";

    recognition.onresult = function(event){
        let command = event.results[0][0].transcript.toLowerCase();
        output.innerHTML = "You said: " + command ;
        

        if(command.includes("hello jarvis")){
           speak("Hi buddy, I Am Jarvis");
        }
        else if(command.includes("time")){
            let time = new Date().toLocaleTimeString();
            speak("Current time is " + time);
        }
        else if(command.includes("date")){
            let date = new Date().toLocaleDateString();
            speak("Today's date is " + date);
        }
        else if(command.includes("open youtube")){
            speak("Opening YouTube");
            window.open("https://youtube.com");
        }
        else if(command.includes("open google")){
            speak("Opening Google");
            window.open("https://google.com");
        }
        else{
            speak("Sorry, I did not understand.");
        }       
       
        ;
    };

    recognition.onerror = function(){
        output.innerHTML = "Error occurred.";
        speak("Sorry, I could not hear you.");
    };
}
