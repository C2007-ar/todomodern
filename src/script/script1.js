const ajout=document.querySelector(".ajout")
let i=0
let x=0
let v=0
let y=0
let z=0
const t=document.getElementById('compteur-tâche')
const term=document.getElementById('compteur-terminé')
const enc=document.getElementById('compteur-encours')
cas = document.querySelectorAll('.case')
let s=i-x;
const pro=document.querySelector('.progre')
const pr=document.querySelector('.pour')
pro.style.display='none'
t.innerText=`${i}`
term.innerText=`${x}`
enc.innerText=`${s}`
const tâches=document.querySelector('.taches')
const form=document.querySelector('form')
function recup() {
    const tach=document.getElementById('tache')
    const ta=tach.value;
    function addTache(){
        const tache=document.createElement('section')
        y=y+1
        z=y%5
        tache.innerHTML=`<section class="w-10/12 border border-gray-400 rounded-lg mx-auto p-3 mt-1.5 flex ta style${z}" draggable="true"><input name="checkbox" type="checkbox" class="mr-auto rounded-sm case"><h3>${ta}</h3><i class="fa-solid fa-edit ml-auto edit"></i><i class="fa-solid fa-trash delete-icon ml-auto delete"></i></section>`
        tâches.appendChild(tache);
    }
    function compt(){
        if(!ta){
           alert('Veuillez fournir la tâche') 
        }
        else{
            addTache();
            i=i+1;
            s=i-x;
            const compt=document.querySelectorAll("#compteur-tâche");
            compt.forEach(comp =>{comp.innerText=`${i}`});
            enc.innerText=`${s}`;
        }
    }
    compt();
    form.reset();
    miseAJourDesTâches()
}
function miseAJourDesTâches(){
    const tache=document.querySelectorAll('.case')
    const terminés=document.querySelectorAll(".case:checked")
    i=tache.length
    x=terminés.length
    t.innerText=`${i}`
    term.innerText=`${x}`
    enc.innerText=`${i-x}`
    pro.style.display='';
    if(x!=0){
        pr.innerText=`${Math.floor((100*x)/i)}%`;
    }
    else{
        pr.innerText=`0%`
    }
    pro.style.width=`${Math.floor((100*x)/i)}%`
    tache.classList.add('bg-green-400')
}

tâches.addEventListener('click', (event)=>{
    if(event.target.type=='checkbox'){
        miseAJourDesTâches()
    }
    else if (event.target.classList.contains('edit')){
        const parent=event.target.closest('.ta')
        const titre=parent.querySelector('h3')
        const nouvelleTâche=prompt('Modifier votre texte', titre.innerText)
        titre.innerText=nouvelleTâche
    }
    else if(event.target.classList.contains('delete')){
        const parent=event.target.closest('.ta')
        parent.remove()
        miseAJourDesTâches()
    }
})