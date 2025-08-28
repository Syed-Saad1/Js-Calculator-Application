var inp = document.getElementById("inputbox");

function operator(value){

  inputbox.value += value

}

function Allclear(){
  inputbox.value = ""
}

function del(){
  inputbox.value = inputbox.value.slice(0,-1);
}


function calculate(){
  inputbox.value = eval(inputbox.value)
}