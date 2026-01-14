let display = document.getElementById("display");

function press(value){
    display.value = display.value + value ;
}

function calculate(){
    try{
    display.value = eval(display.value);
}catch {
    display.value = "ERROR";
}
}

function clearDisplay(){
    display.value="";
}

document.addEventListener("keydown", function(event){
    let key = event.key;

    if ((key >= '0' && key <= '9') || key === '+' || key === '-' || key === '*' || key === '/' || key === '.') {
    press(key);  
  }
  else if (key === "Enter") {
    calculate(); 
  }
  else if (key === "Backspace") {
    display.value = display.value.slice(0, -1); 
  }
  else if (key === "Escape") {
    clearDisplay();
  }
});