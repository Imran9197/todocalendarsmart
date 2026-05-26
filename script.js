let calendar = document.getElementById("calendar")
let monthYear = document.getElementById("monthYear")
let taskList = document.getElementById("taskList")
let selectedDateTitle = document.getElementById("selectedDateTitle")

let taskForm = document.getElementById("taskForm")
let filter = document.getElementById("filter")

let currentDate = new Date()
let selectedDate = null
let editIndex = null

let tasks = JSON.parse(localStorage.getItem("tasks")) || {}

function renderCalendar(){

calendar.innerHTML=""

let year = currentDate.getFullYear()
let month = currentDate.getMonth()

let firstDay = new Date(year,month,1).getDay()
let daysInMonth = new Date(year,month+1,0).getDate()

monthYear.innerText = currentDate.toLocaleString("default",{month:"long"})+" "+year

for(let i=0;i<firstDay;i++){
let empty=document.createElement("div")
calendar.appendChild(empty)
}

for(let day=1;day<=daysInMonth;day++){

let dateDiv=document.createElement("div")
dateDiv.innerText=day

dateDiv.onclick=()=>{
selectedDate=`${year}-${month+1}-${day}`
showTasks()
}

calendar.appendChild(dateDiv)

}

}

function showTasks(){

taskList.innerHTML=""

selectedDateTitle.innerText="Tasks for "+selectedDate

let dayTasks = tasks[selectedDate] || []

let filterValue = filter.value

dayTasks.forEach((task,index)=>{

if(filterValue==="completed" && task.status!=="Completed") return
if(filterValue==="pending" && task.status!=="Pending") return

let li=document.createElement("li")
li.className="task"

if(task.status==="Completed"){
li.classList.add("completed")
}

li.innerHTML=`
<b>${task.title}</b> (${task.priority}) <br>
${task.description} <br>
${task.time || ""}
<br>
<button onclick="editTask(${index})">Edit</button>
<button onclick="deleteTask(${index})">Delete</button>
`

taskList.appendChild(li)

})

}

taskForm.onsubmit=function(e){

e.preventDefault()

if(!selectedDate){
alert("Select a date first")
return
}

let task={
title:title.value,
description:description.value,
priority:priority.value,
time:time.value,
status:status.value
}

if(!tasks[selectedDate]){
tasks[selectedDate]=[]
}

if(editIndex!==null){
tasks[selectedDate][editIndex]=task
editIndex=null
}else{
tasks[selectedDate].push(task)
}

localStorage.setItem("tasks",JSON.stringify(tasks))

taskForm.reset()

showTasks()

}

function deleteTask(index){

tasks[selectedDate].splice(index,1)

localStorage.setItem("tasks",JSON.stringify(tasks))

showTasks()

}

function editTask(index){

let task=tasks[selectedDate][index]

title.value=task.title
description.value=task.description
priority.value=task.priority
time.value=task.time
status.value=task.status

editIndex=index

}

document.getElementById("prevMonth").onclick=()=>{
currentDate.setMonth(currentDate.getMonth()-1)
renderCalendar()
}

document.getElementById("nextMonth").onclick=()=>{
currentDate.setMonth(currentDate.getMonth()+1)
renderCalendar()
}

filter.onchange=showTasks

renderCalendar()