const input = document.getElementById("taskInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");
const pesan = document.getElementById("pesan");

btn.addEventListener("click", function() {

    if (input.value.trim() === "") return;

    const li = document.createElement("li");

    const check = document.createElement("input");
    check.type = "checkbox";

    check.addEventListener("change", function(){

        if(check.checked){
            li.classList.add("done");
        }else{
            li.classList.remove("done");
        }

    });

    li.appendChild(check);

    li.append(" " + input.value + " ");

    const delBtn = document.createElement("button");
    delBtn.innerText = "Hapus";

    delBtn.addEventListener("click", function () {

    li.classList.add("hilang");

    li.addEventListener("animationend", function () {
        li.remove();
    });

});

    li.appendChild(delBtn);

    list.appendChild(li);

    input.value = "";
    pesan.innerText = "";

});

clearBtn.addEventListener("click", function(){

    if(list.children.length === 0){
        pesan.innerText = "Tidak ada yang bisa dihapus";
        return;
    }

    Array.from(list.children).forEach(li => {
    li.classList.add("hilang");

    li.addEventListener("animationend", function () {
        li.remove();
    });
});
    pesan.innerText = "";

});