const display=document.getElementById("display");
const result=document.getElementById("result");


function appendtodisplay(input){
    display.value+=input;
}



function calculate(){
    result.innerHTML=eval(display.value);
}


function clearall(){
    result.innerHTML= "0";
    display.value= " ";
}


function cleardisplay(){
    let new_display=display.value;
    display.value= new_display.substring(0, new_display.length -1);
}


