let submit=document.querySelector("#submit");
let inp=document.querySelector("#inp");
let main=document.querySelector("#main");
let id;
let arr=[];

submit.addEventListener("click",one);

function one(){
    if(inp.value.trim()===""){
        alert("Enter Something");
    }
    else{
    let obj={
        title:inp.value,
        status:'pending',
        id:id,
        del_show: 'false',
    }
    id++;

    localStorage.setItem("id", id);

       arr.push(obj);
       display(obj);
       inp.value="";
    }
}
function display(obj){

    if(obj.del_show == 'false'){
        
    let div=document.createElement("div");
    div.classList.add("dyn-div");
    let check=document.createElement("input");
    check.type="checkbox";
    let input=document.createElement("input");
    input.type="text";
    let delet=document.createElement("button");
    delet.textContent="DEL";
    input.value=obj.title;
    input.readOnly=true;
    
    delet.addEventListener("click",()=>{
        div.remove();
        obj.del_show= 'true';
        local();
    })
    let edit=document.createElement("button");
    edit.textContent="EDIT";

    edit.addEventListener("click", () => {
         input.readOnly = false;
        input.focus();
       
        let exists=div.querySelector(".save-btn");
        if(!exists){
            let save=document.createElement("button");
            save.textContent="Save";
            save.classList.add("save-btn");
            save.addEventListener("click",()=>{
            obj.title=input.value;
            input.readOnly=true;
            save.remove();
            local();
            });
            div.append(save);
        }
        local();
    });

    if (obj.status == "completed") {
        check.checked = true;
        input.style.textDecoration = "line-through";
    }

   check.addEventListener("click",()=>{
    if(check.checked==true){
         obj.status="completed";
         input.style.textDecoration="line-through";
    }
    else{
        obj.status="pending";
        input.style.textDecoration="none";
    }
    local();
   })
    div.append(check);
    div.append(input);
    div.append(delet);
    div.append(edit);
    main.append(div);
    
    local();
}
}
 document.addEventListener('DOMContentLoaded',show);
function show()
{
    let data = localStorage.getItem('data');
   if(data){
   let orignal = JSON.parse(data);
    arr = orignal;
    id=JSON.parse(localStorage.getItem("id"));

    arr.forEach(element => {
        display(element);  
    });
}    
}
function local(obj){
    let data = JSON.stringify(arr);
    localStorage.setItem('data',data);
    
}


