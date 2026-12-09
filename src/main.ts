const Task: string[] = [
  "learn typescript",
  "practise css",
  "learn git",
  "read documentation",
  "update portfolio",
];

Task.includes("update portfolio");
if (Task.includes("update portfolio")) {
  console.log(
    `Task already exist at value ${Task.indexOf("update portfolio")}`,
  );
} else {
  Task.push("update portfolio");
}

const taskToRemove = "practise css";
const index = Task.indexOf(taskToRemove);

if (index !== -1) {
  Task.splice(index, 1);
} else {
  console.log("no task to remove");
}

console.log("Task Tracker");
console.log("----------------");
for (let i = 0; i < Task.length; i++) {
  console.log(`${i + 1}. ${Task[i]}`);
}

console.log("----------------------");
console.log(`Total task: ${Task.length}`);
