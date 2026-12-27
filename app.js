const input = document.querySelector("#cityinput");
const btn = document.querySelector("#searchbtn")
const namee = document.querySelector("#cityname")
const temp = document.querySelector("#temp")
const weth = document.querySelector("#mosum");

btn.addEventListener("click",async()=>{
    const val = input.value;
     if(val== ""){
        alert("please Enter any City Name");
        return;
     }
     try{
        namee.textContent= "Loading..."
        temp.textContent = "";
        weth.textContent = "";
         const URl =  await fetch(`https://wttr.in/${val}?format=j1`)
    const data = await URl.json();


const namearea = `Area Name: ${data.nearest_area[0].areaName[0].value}`;
namee.textContent = namearea;


const weather = `Weather Condition: ${data.current_condition[0].weatherDesc[0].value}`;
weth.textContent = weather;

const temperature = `Temperature: ${data.current_condition[0].temp_C}C`;
temp.textContent = temperature;
    
     } catch(error){
        alert ("You Enter a Wrong City")
     }
     input.addEventListener("keydown",(e)=>{
        if(e.key == "Enter"){
            btn.click();

        }
        else{

            
        }

     })
    
      
    
})