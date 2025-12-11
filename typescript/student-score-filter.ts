interface Student {
    name: string;
    score: number;
}

const students : Student [] = [
    {name: 'Nga', score: 9.5,},
    {name: 'Phương', score: 8.0,},
    {name: 'Ly', score: 6.5,},
    {name: 'Minh', score: 7.0,},
    {name: 'An', score: 5.5}
];

const filterStudents = (students: Student[], threshold: number): Student[] => {
    return students.filter(student => student.score >= threshold);
}
console.log("Students with score >= 7.0:", filterStudents(students, 7.0));

const getAverageScore = (students: Student[]): number => {
    const totalScore = students.reduce((sum, student) => sum + student.score, 0);
    return totalScore / students.length;
}
console.log("Average score of all students:", getAverageScore(students));