const factsDisplay = document.getElementById("facts");
const nextBtn = document.getElementById("next-btn");

function randomColor(){
    const red =Math.floor(Math.random()*255);
    const green =Math.floor(Math.random()*255);
    const blue =Math.floor(Math.random()*255);

     return `rgb(${red},${green}, ${blue})`;
   
}

async function getFacts()
{
    try{
    factsDisplay.innerHTML = "Loading..";

    const response = await fetch("https://catfact.ninja/fact");
    
    const data = await response.json()
    factsDisplay.innerText = data.fact;
    console.log(data);
    factsDisplay.style.color = randomColor();

    }
    catch{
        factsDisplay.innerHTML ="oops ! couldnt fetch a fact";
        console.log("data isnt available");
    }

}
nextBtn.addEventListener("click",()=>{
    getFacts();
});
getFacts();