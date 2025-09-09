const input = document.getElementById("task-input");
const addTask = document.getElementById("add-task");
const clearAll = document.getElementById("clear-all");
const tasks = document.getElementById("tasks");
const completedCount = document.getElementById("completed-count");
const incompletedCount = document.getElementById("incompleted-count");
const msg = document.getElementById("msg")
let countCom = 0;
let countIn = 0;

addTask.addEventListener("click", () => {

  if (input.value.trim() == "") {
    msg.textContent = "\"⚠️ Add a task before saving.\"";
    input.value = "";
  }
  else {
    const li = document.createElement("li");
    li.classList.add("li");

    const div1 = document.createElement("div");
    div1.classList.add("div1");
    const div2 = document.createElement("div");
    div2.classList.add("div2");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("checkbox");
    const span = document.createElement("span");
    span.textContent = input.value;
    span.classList.add("textContent");
    const edit = document.createElement("button");
    edit.classList.add("edit");
    edit.innerHTML = `<svg  class="svg-e" width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M21.1213 2.70705C19.9497 1.53548 18.0503 1.53547 16.8787 2.70705L15.1989 4.38685L7.29289 12.2928C7.16473 12.421 7.07382 12.5816 7.02986 12.7574L6.02986 16.7574C5.94466 17.0982 6.04451 17.4587 6.29289 17.707C6.54127 17.9554 6.90176 18.0553 7.24254 17.9701L11.2425 16.9701C11.4184 16.9261 11.5789 16.8352 11.7071 16.707L19.5556 8.85857L21.2929 7.12126C22.4645 5.94969 22.4645 4.05019 21.2929 2.87862L21.1213 2.70705ZM18.2929 4.12126C18.6834 3.73074 19.3166 3.73074 19.7071 4.12126L19.8787 4.29283C20.2692 4.68336 20.2692 5.31653 19.8787 5.70705L18.8622 6.72357L17.3068 5.10738L18.2929 4.12126ZM15.8923 6.52185L17.4477 8.13804L10.4888 15.097L8.37437 15.6256L8.90296 13.5112L15.8923 6.52185ZM4 7.99994C4 7.44766 4.44772 6.99994 5 6.99994H10C10.5523 6.99994 11 6.55223 11 5.99994C11 5.44766 10.5523 4.99994 10 4.99994H5C3.34315 4.99994 2 6.34309 2 7.99994V18.9999C2 20.6568 3.34315 21.9999 5 21.9999H16C17.6569 21.9999 19 20.6568 19 18.9999V13.9999C19 13.4477 18.5523 12.9999 18 12.9999C17.4477 12.9999 17 13.4477 17 13.9999V18.9999C17 19.5522 16.5523 19.9999 16 19.9999H5C4.44772 19.9999 4 19.5522 4 18.9999V7.99994Z" fill="currentColor"/>
</svg>`;

    const deletebtn = document.createElement("button");
    deletebtn.classList.add("deletebtn");
    deletebtn.innerHTML = `
    <svg class="svg-e" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" 
     width="24px" height="24px" fill="currentColor">
     <path d="M 28 6 C 25.791 6 24 7.791 24 10 L 24 12 L 23.599609 12 L 10 14 L 10 17 L 54 17 L 54 14 L 40.400391 12 L 40 12 L 40 10 C 40 7.791 38.209 6 36 6 L 28 6 z M 28 10 L 36 10 L 36 12 L 28 12 L 28 10 z M 12 19 L 14.701172 52.322266 C 14.869172 54.399266 16.605453 56 18.689453 56 L 45.3125 56 C 47.3965 56 49.129828 54.401219 49.298828 52.324219 L 51.923828 20 L 12 19 z M 20 26 C 21.105 26 22 26.895 22 28 L 22 51 L 19 51 L 18 28 C 18 26.895 18.895 26 20 26 z M 32 26 C 33.657 26 35 27.343 35 29 L 35 51 L 29 51 L 29 29 C 29 27.343 30.343 26 32 26 z M 44 26 C 45.105 26 46 26.895 46 28 L 45 51 L 42 51 L 42 28 C 42 26.895 42.895 26 44 26 z"/>
   </svg>`;

    deletebtn.addEventListener("click", () => {
      li.remove();
      if (checkbox.checked) {
        countCom--;
        completedCount.textContent = `Completed:${countCom}`;
      }
      else {
        countIn--;
        incompletedCount.textContent = `Incompleted:${countIn}`;
      }

      msg.textContent = `"🗑️ '${span.textContent}' has been deleted."`;
      setTimeout(() => {
        msg.textContent = "";
      }, 2000);
    });

    checkbox.addEventListener("change", () => {
      span.classList.toggle("completed");
      if (checkbox.checked) {
        countCom++;
        completedCount.textContent = `Completed:${countCom}`;
        countIn--;
        incompletedCount.textContent = `Incompleted:${countIn}`;
        msg.textContent = `"✔️ '${span.textContent}' marked as completed."`;
        setTimeout(() => {
          msg.textContent = "";
        }, 2000);
      }
      else {
        countCom--;
        completedCount.textContent = `Completed:${countCom}`;
        countIn++;
        incompletedCount.textContent = `Incompleted:${countIn}`;
        msg.textContent = `"❌ '${span.textContent}' marked as incompleted."`;
        setTimeout(() => {
          msg.textContent = "";
        }, 2000);
      }
    });

    edit.addEventListener("click", () => {
      const editspan = document.createElement("input");
      editspan.type = "text";
      editspan.value = span.textContent;
      editspan.classList.add("edit-input");
      div1.replaceChild(editspan, span);
      editspan.focus();

      editspan.addEventListener("keydown", (e) => {
        if (e.key == "Enter") {
          span.textContent = editspan.value;
          div1.replaceChild(span, editspan);
        }
      });

      editspan.addEventListener("blur", () => {
        span.textContent = editspan.value;
        div1.replaceChild(span, editspan);

        msg.textContent = `"✏️ '${span.textContent}' has been updated!."`;
        setTimeout(() => {
          msg.textContent = "";
        }, 2000);
      });
    });

    div1.appendChild(checkbox);
    div1.appendChild(span);
    div2.appendChild(edit);
    div2.appendChild(deletebtn);
    li.appendChild(div1);
    li.appendChild(div2);

    tasks.appendChild(li);

    input.value = "";
    msg.textContent = "\"✅ Task added.\"";

    countIn++;
    incompletedCount.textContent = `Incompleted:${countIn}`;
    setTimeout(() => {
      msg.textContent = "";
    }, 2000);
  }
});

clearAll.addEventListener("click", () => {
  tasks.innerHTML = "";
  input.value = "";
  countIn = 0;
  countCom = 0;
  incompletedCount.textContent = `Incompleted:${countIn}`;
  completedCount.textContent = `Completed:${countCom}`;
  msg.textContent = "\"🧹 All task cleared.\"";
  setTimeout(() => {
    msg.textContent = "";
  }, 2000);
});


