const students = [
  { id: 1, name: "Alice Johnson", scores: [85, 92, 78], status: "" },
  { id: 2, name: "Bob Smith", scores: [56, 35, 44], status: "" },
  { id: 3, name: "Charlie Davis", scores: [92, 94, 89], status: "" },
  { id: 4, name: "Diana Prince", scores: [60, 72, 68], status: "" },
  { id: 5, name: "Ethan Hunt", scores: [45, 56, 38], status: "" },
  { id: 6, name: "Fiona Gallagher", scores: [75, 80, 82], status: "" },
  { id: 7, name: "George Miller", scores: [95, 91, 88], status: "" },
  { id: 8, name: "Hannah Abbott", scores: [82, 79, 85], status: "" },
  { id: 9, name: "Ian Wright", scores: [35, 70, 67], status: "" },
  { id: 10, name: "Jenny Kim", scores: [90, 93, 91], status: "" }
];


students.forEach((student)=>{
 let total = 0;
    for (let score of student.scores){
     total += score;
   
    }
 let avg = student.average = Math.floor(total / student.scores.length);
   if (avg >= 50){
        student.status = "Passed";
    } else {
       student.status = "Failed";
    }
 

  console.log(student.name, "is", student.status)
console.log(total)
});