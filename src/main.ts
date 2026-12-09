const Task: string[] = [
  "learn typescript",
  "practise css",
  "learn git",
  "read documentation",
  "remove this!",
];
/* task add första if för att inte skapa något vid tom tasklist */

if (Task.length === 0) {
} else if (Task.includes("update portfolio")) {
  console.log(
    `Task already exist at value ${Task.indexOf("update portfolio")}`,
  );
} else {
  Task.push("update portfolio");
}

/* task remove */

const taskToRemove = "remove this!";
const index = Task.indexOf(taskToRemove);

if (Task.length === 0) {
} else if (index === -1) {
  console.log("no task to remove");
} else {
  Task.splice(index, 1);
}
/* task search */
if (Task.length === 0) {
} else if (Task.includes("learn git")) {
  console.log(`task found at row ${Task.indexOf("learn git")}`);
} else {
  console.log("task not found");
}
console.log("=========================");
console.log("Task Tracker");
console.log("=========================");
for (let i = 0; i < Task.length; i++) {
  console.log(`${i + 1}. ${Task[i]}`);
}
if (Task.length === 0) {
  console.log("no task available");
}
console.log("----------------------");
console.log(`Total tasks: ${Task.length}`);
