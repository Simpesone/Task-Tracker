const appName = "Task Tracker";
const appVersion = " 1.0.0";

const taskTitle = "learn Typescript";
const taskDescription = "practise variables and conditions";

const priority: number = 3;
const estimateMinutes = 60;

let spendMinutes = 20;
let isCompleted = false;

const remainingMinutes = estimateMinutes - spendMinutes;
const status = isCompleted ? "Completed" : "Not completed";

let prioritylabel: string;

switch (priority) {
  case 1:
    prioritylabel = "low";
    break;

  case 2:
    prioritylabel = "medium";
    break;

  case 3:
    prioritylabel = "high";
    break;

  default:
    prioritylabel = "unknown";
}

console.log(`
    ${appName} - Version${appVersion}
    --------------------------------
    task: ${taskTitle}
    description: ${taskDescription}

    priority:${prioritylabel}
    status:${status}


    estimated time: ${estimateMinutes} minutes
    spent time: ${spendMinutes} minutes
    remaining time: ${remainingMinutes} minutes
    `);
if (priority === 3 && !isCompleted) {
  console.log("This task has high priority! and is not completed");
}
