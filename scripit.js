// // let box = document.getElementById("box");

// // let todo = ["NOTE #1", "NOTE #2", "NOTE #3"];

// // function renderData(todo) {
// //   todo.forEach((item, index) => {
// //     let div = document.createElement("div");

// //     div.className = "flex justify-between w-[500px] mx-auto";

// //     div.innerHTML = `
// //      <div>
// //         <input type="checkbox"/>
// //         <span>${item}</span>
// //       </div>
// //       <div>
// //         <button class="edit>✏️</button>
// //         <button class="delete">delete</button>
// //       </div>
// //     `;

// //     let deleteBtn = div.querySelector(".delete");
// //     let editBtn = div.querySelector(".edit");

// //     deleteBtn.addEventListener("click",()=>{
// //         alert("salom")
// //     })

// //     // deleteBtn.addEventListener("click", () => {
// //     //     let filteredTodo = todo.filter((todoItm, indexTodo) => {
// //     //         if (indexTodo !== index) {
// //     //             return todoItm;
// //     //         }
// //     //         console.log(filteredTodo);
// //     //     });
// //     // });

// //     box.appendChild(div);
// //   });
// // }

// // renderData(todo);


// let box = document.getElementById("box")


// let todo = ["NOTE #1", "NOTE #2", "NOTE #3"]

//     box.innerHTML = "";

// function renderData(todo) {
//     todo.forEach((item, index) => {
//      let div = document.createElement("div")

//   div.className = "flex justify-between  w-[500px] mx-[auto]"

//    div.innerHTML = `
//    <div>
//    <input type="checkbox"/>
   
//    <span>${item}</span>
//    </div>
//    <div>
//      <button class="edit">✏️</button>
//    <button class="delete">❌</button>
//    </div>
//    `
//    let editBtn = div.querySelector(".edit")
//     let deleteBtn = div.querySelector(".delete")

//     deleteBtn.addEventListener("click", () => {
//         let filteredTodo = todo.filter((todoItem, indexTodo) => {
//          if(indexTodo !== index){
//           return todoItem;
//          }
           
//         });
//         console.log(filteredTodo)
//     });

//     renderData(filteredTodo)

//    box.appendChild(div)    
//     });
  
// }

// renderData(todo)



let box = document.getElementById("box");
let search = document.getElementById("search");
let send = document.getElementById("send");
let dl = document.getElementById("dl");

let todo = ["NOTE #1", "NOTE #2", "NOTE #3"];

function renderData(data) {
    box.innerHTML = ``
data.forEach((item, index) => {
    let div = document.createElement("div")
    div.className = "flex justify-between w-[500px] mx-auto mb-[5px]"
    div.innerHTML = `
    <div><input class="inp" type="checkbox"/>
    <span class="sp">${item}</span></div>
    <div><button class="edit">✏️</button>
    <button class="delete">❌</button></div>
    `

    let deletebtn = div.querySelector(".delete")
    let editbtn = div.querySelector(".edit")
    let inp = div.querySelector(".inp")
let sp = div.querySelector(".sp")

inp.addEventListener("change", () => {
    if(inp.checked) {
   sp.style.textDecoration = "line-through";
}
else{
    sp.style.textDecoration = "none";
}
})

deletebtn.addEventListener("click", () => {
 let savol = confirm("'NOTE' ni o'chirishga aminmisiz?")
    if(savol === true) {
         let filtered = data.filter((dataItem,indexdata) => {
    if(indexdata !== index) {
        return dataItem;
    }
  })



  todo = filtered;

  renderData(todo)
    }
    else{

    }
})
editbtn.addEventListener("click", () => {
    let nom = prompt("Yangi nomi kiriting:")
    if(nom !== null && nom !== "") {
        sp.textContent = nom;
    }
})

if(search.value === "" || sp.textContent.includes(search.value)) {
div.style.display = "flex";
}
else{
div.style.display = "none";
}



    box.appendChild(div);
}) 
dl.onclick = () => {
    if(dl.textContent === "🌙") {
        document.body.style.backgroundColor = "#252525"
        document.body.style.color = "white"
        dl.textContent = "☀️"
    }
    else{
 document.body.style.backgroundColor = "white"
        document.body.style.color = "black"
        dl.textContent = "🌙"
    }
}
// foreach tugagan qism!
};


send.addEventListener("click", () => {
renderData(todo)
})
renderData(todo);

