const btn = document.getElementById("btn")
const weightConditionEl = document.getElementById("weight-condition")
function getBmi(){
    const heightVal = document.getElementById("height").value/100
    const weigthVal = document.getElementById("weight").value
    const bmiInput = document.getElementById("bmi")

    if(!heightVal || !weigthVal){
        return
    }
    const bmiVal = weigthVal/(heightVal**2)

    bmiInput.value  =  bmiVal

    if(bmiVal < 18.5){
        weightConditionEl.innerHTML = "Under Weight"
    }
    else if(bmiVal>=18.5 && bmiVal <=24.9){
        weightConditionEl.innerHTML = "Normal weight"
        
    }
    else if(bmiVal>=25 && bmiVal <=29.9){
        weightConditionEl.innerHTML = "Overweight"

    }
    else if(bmiVal >30){
        weightConditionEl.innerHTML = "Obesity"

    }

}


btn.addEventListener("click" , getBmi)