function Question1(Selected, Correct, Question){
    if (Selected == Correct){
        document.getElementById(Question).innerHTML="Correct"
        document.getElementById(Question).style.color="green"
    }
    else{
        document.getElementById(Question).innerHTML="Incorrect"
        document.getElementById(Question).style.color="red"
    }
}