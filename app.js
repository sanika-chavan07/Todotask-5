let cl = console.log;

let todoItem = document.getElementById("todoItem");
let todoForm = document.getElementById("todoForm");
let todoContainer = document.getElementById("todoContainer");
let updateBtn=document.getElementById("updateBtn")
let addbtn=document.getElementById("addbtn")

let stdArr = [
  { todoItem: 'Practice', todoId: '1' },
  { todoItem: 'Revision', todoId: '2' }
];

function uuidv4() {
  return 'xxxx-4xxx-yxxx'.replace(/[xy]/g, function (c) {
    let r = Math.random() * 16 | 0,
        v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}
 let EDIT_ID=null;
function createList(arr) {
  let result = `<ul class="list-group">`;

  arr.forEach(ele => {
    result += `
      <li id="${ele.todoId}" class="list-group-item d-flex justify-content-between">
        <strong>${ele.todoItem}</strong>
        <div>
          <i onclick="onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
           <i  onclick="onEdit(this)"class="fa-solid fa-pen-to-square fa-2x text-success"></i>
        </div>
      </li>
    `;
  });

  result += `</ul>`;
  todoContainer.innerHTML = result;
}

createList(stdArr);

function ontodoSubmit(e) {
  e.preventDefault();

  if (todoItem.value.trim() === "") {
    alert("Enter Todo Item");
    return;
  }

  let newObj = {
    todoItem: todoItem.value.trim(),
    todoId: uuidv4()
  };

  stdArr.unshift(newObj);
  createList(stdArr);
  todoForm.reset();

  Swal.fire({
    title: "New Todo Added!",
    icon: "success"
  });
}

function onRemove(ele) {
  let removeId = ele.closest("li").id;

  let confirmDelete = confirm("Are you sure?");
  if (!confirmDelete) return;

  stdArr = stdArr.filter(todo => todo.todoId !== removeId);
  createList(stdArr);
}

todoForm.addEventListener("submit", ontodoSubmit);


// ************************** on Edit***********88888
function onEdit(ele){
  let EDIT_ID=ele.closest("li").id
  let obj=stdArr.find(t=>t.todoId===EDIT_ID)
  todoItem.value=obj.todoItem;
 
addbtn.innerText="Update todo";

}
// ********************** update todo**************
let updatetodo={
  todoItem:todoItem.updatetodo,
  todoId:EDIT_ID,
};
let index=stdArr.findIndex(t=>t.todoId===EDIT_ID)
stdArr[index]=updatetodo;

todoForm.reset();
addbtn.innerText="Add todo"


createList(stdArr)

// Swal.fire({
//     title: "todo Updated",
//     icon: "success"
  // });





  // **************8  EVENT ***********888
  todoForm.addEventListener("submit",function(e){
    if(addbtn.innerText==="ADD Todo"){
      ontodoSubmit(e)
    }else{
      e.preventDefault();
      updatetodo()
    }



  })
