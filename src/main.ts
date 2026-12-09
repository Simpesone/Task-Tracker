const Task: string[] = [
  "learn typescript",
  "practise css",
  "learn git",
  "read documentation",
  "remove this!",
];
/* kopia */

const backupTask = [...Task];
if (backupTask.length === 0) {
} else if (backupTask.includes("backup task")) {
  console.log(
    `Task already exist at number ${backupTask.indexOf("update portfolio") + 1}`,
  );
} else {
  backupTask.push("backup task");
}

/* task add första if för att inte skapa något vid tom tasklist */

if (Task.length === 0) {
} else if (Task.includes("update portfolio")) {
  console.log(
    `Task already exist at value ${Task.indexOf("update portfolio")}`,
  );
} else {
  Task.push("update portfolio");
}
/* task exist */
if (Task.length === 0) {
} else if (Task.includes("learn typescript")) {
  console.log(
    `Task already exist at number ${Task.indexOf("learn typescript") + 1}`,
  );
} else {
  Task.push("learn typescript");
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
/* for loop replay array (i + 1) for numbers before */
for (let i = 0; i < Task.length; i++) {
  console.log(`${i + 1}. ${Task[i]}`);
}
if (Task.length === 0) {
  console.log("no task available");
}
console.log("----------------------");
console.log(`Total tasks: ${Task.length}`);

console.log(backupTask);
