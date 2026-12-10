const appTitle = "Task Tracker";
const version = " 1.0.3";
const task: string[] = [
  "Learn GIT",
  "Update ts",
  "Update Tasks",
  "Learn python",
  "Learn react",
  "Learn css",
  "Learn ts",
];
/* add task */
function addTask(title: string): void {
  if (task.includes(title)) {
    console.log(`task ${title} already exists`);
    return;
  }
  task.push(title);
  console.log(`Task added: ${title}`);
}
/* remove task */
function removeTask(title: string): void {
  const index = task.indexOf(title);
  if (index === -1) {
    console.log("task not found");
    return;
  }
  task.splice(index, 1);
  console.log(`Task removed: ${title}`);
}
/* check task (false/true) */
function taskExists(title: string): boolean {
  return task.includes(title);
}

console.log("=====================");
console.log(`|${appTitle}|${version}|`);
console.log("=====================");

console.log("|↓Tasks to complete↓|");
console.log("---------------------");

for (let i = 0; i < task.length; i++) {
  console.log(`${i + 1}. ${task[i]}`);
}
console.log("---------------------");
console.log("|↓Task      Changes↓|");
console.log("---------------------");
/*addTask("learn react");
addTask("learn python");
addTask("learn git");
addTask("practise css");
addTask("update portfolio");
addTask("read documentation");
addTask("practise css");

removeTask("read documentation");
console.log(`${taskExists("practise css")}`);
*/
