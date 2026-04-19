const summarizeStudent = (students) => {
  return students.map((student) => {
    let grade = '';

    if (student.score >= 70) {
      grade = 'A';
    } else if (student.score >= 60) {
      grade = 'B';
    } else if (student.score >= 50) {
      grade = 'C';
    } else if (student.score >= 40) {
      grade = 'D';
    } else {
      grade = 'F';
    }

    return student.name + " scored " + student.score + " — Grade: " + grade;
  });
};


const students = [
  { name: 'Ade', score: 88 },
  { name: 'Esther', score: 62 },
  { name: 'Tech', score: 45 },
  { name: 'Kola', score: 30 }
];

console.log(summarizeStudent(students));