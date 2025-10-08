const inputBox = document.getElementById("input");

const buttons = document.querySelectorAll("button");

const arr = [
  button1, button2, button3, button4, button5, button6,
  button7, button8, button9, button10, button11, button12,
  button13, button14, button15, button16, button17, button18
];

let string = "";

 buttons.forEach(element => {
      element.addEventListener("click", (e) => {
       
   if (e.target.innerHTML === "=") {
          try {
            string = eval(string);
            inputBox.value = string;
          } catch {
            inputBox.value = "Error";
            string = "";
          }
        } 
    else if (e.target.innerHTML === "DEL") {
      string = string.slice(0, -1);
      inputBox.value = string;
    } 
    else if (e.target.innerHTML === "RESET") {
      string = "";
      inputBox.value = string;
    } 
    else if (e.target.innerHTML === "X") {
      string += "*";   
      inputBox.value = string;
    }
    else {
      string += e.target.innerText;
      inputBox.value = string;
    }
  });
});
