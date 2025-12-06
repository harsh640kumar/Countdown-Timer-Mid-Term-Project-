
let x

function showNote(){
    let n=document.getElementById("note")
    n.classList.add("show")
    setTimeout(()=>n.classList.remove("show"),2500)
}

function startTimer(){
    let s=parseInt(document.getElementById("sec").value)
    clearInterval(x)
    document.getElementById("time").innerText=s

    x=setInterval(()=>{
        s--
        document.getElementById("time").innerText=s

        if(s<=0){
            clearInterval(x)

            let b1=document.getElementById("beep").cloneNode()
            let b2=document.getElementById("beep").cloneNode()
            b1.play()
            setTimeout(()=>b2.play(),400)

            showNote()
        }
    },1000)
}
