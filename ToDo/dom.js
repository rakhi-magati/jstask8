const input = document.querySelector("#taskInput");
const button = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");


button.addEventListener("click", function () {

    // Get user input value
    const taskValue = input.value;

    // Create new <li>
    const li = document.createElement("li");

    // Set innerText from user input
    li.innerText = taskValue;

    // Appling the styling using style.property
    li.style.backgroundColor = "#c9ffd5";
    li.style.padding = "8px";
    li.style.borderRadius = "5px";

    // Add class using setAttribute()
    li.setAttribute("class", "task-item");

    list.append(li);

    li.addEventListener("click", function () {
        li.remove();
    });

    input.value = "";
});
