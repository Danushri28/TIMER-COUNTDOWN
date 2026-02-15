let countdown;
document.getElementById('startbutton').addEventListener('click',()=>{
    const dateValue = document.getElementById('dateInput').value;
    const timeValue = document.getElementById('timeInput').value;
    if(!dateValue || !timeValue){
        alert("Kindly select date and time");
        return;
    }
    const target = new Date(`${dateValue}T${timeValue}`).getTime();
    
    clearInterval(countdown);
    countdown = setInterval(()=>{
        const now = new Date().getTime();
        const dis = target - now;
        if(dis < 0){
            document.getElementById('headline').innerText = "Time is up! "
            return;
        }
        const d = Math.floor(dis/(1000 * 60 * 60 * 24));
        const h = Math.floor((dis%(1000 * 60 * 60 * 24))/(1000 * 60 * 60));
        const m = Math.floor((dis % (1000 * 60 * 60))/(1000 * 60));
        const s = Math.floor((dis % (1000 * 60))/(1000));
        //update
        document.getElementById('days').innerText = d.toString().padStart(2, '0');
        document.getElementById('hours').innerText = h.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = m.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = s.toString().padStart(2, '0');
    },1000);    
});

const btn = document.getElementById('theme');
btn.addEventListener('click',()=>{
    document.body.classList.toggle('dark-mode');
    if(document.body.classList.contains('dark-mode')){
        btn.textContent = "Light mode";
    }
    else{
        btntext.textContent = "Dark mode";
    }
});



