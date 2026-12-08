const appName = "Task Tracker";
const appVersion = " 1.0.0";

let thisTask = "Learn Typescript";
const taskTitle = thisTask || "untitled task";
let thisDescription = "practise TypeScript fundamentals";
const taskDescription = thisDescription || "No description provided";

const priority: number = 3;
const estimateMinutes = 60;
const bonusTime = 10;

let spentMinutes = -20 % estimateMinutes;
const isCompleted = false;

let remainingMinutes = estimateMinutes - spentMinutes;
let status = "not started";

let exceededTime = spentMinutes - estimateMinutes;
const usedTime = Math.round((spentMinutes / estimateMinutes) * 100);

if (spentMinutes > 0) {
  status = "in Progress";
} else if (isCompleted) {
  status = "completed";
}

if (spentMinutes < estimateMinutes) {
  exceededTime = 0;
}

if (spentMinutes > estimateMinutes) {
  remainingMinutes = 0;
}

if (spentMinutes < 0) {
  spentMinutes = 0;
}
if (remainingMinutes > estimateMinutes) {
  remainingMinutes = estimateMinutes;
}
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
    prioritylabel = "unspecified";
}
if (isCompleted) {
  console.log(`
    ${appName} - Version${appVersion}
    --------------------------------
    task: ${taskTitle}
    description: ${taskDescription}

    priority:${prioritylabel}
    status:${status}


    estimated time: ${estimateMinutes} minutes
    total time: ${estimateMinutes + bonusTime}
    spent time: ${spentMinutes} minutes
    time used: ${usedTime} %

    `);
} else {
  console.log(`
    ${appName} - Version${appVersion}
    --------------------------------
    task: ${taskTitle} ||
    description: ${taskDescription}

    priority:${prioritylabel}
    status:${status}


    estimated time: ${estimateMinutes} minutes
    total time: ${estimateMinutes + bonusTime}
    spent time: ${spentMinutes} minutes
    remaining time: ${remainingMinutes} minutes
    exceeded time over estimated time: ${exceededTime} minutes

    `);
}
if (priority === 3 && !isCompleted) {
  console.log("This task has high priority! and is not completed");
}
if (isCompleted && spentMinutes > estimateMinutes) {
  console.log("Completed on overtime");
}

if (!isCompleted && spentMinutes >= estimateMinutes) {
  console.log("Warning: Estimated time exceeded!");
}

if (isCompleted) {
  console.log(`Great job! You completed a ${prioritylabel} priority task`);
}
