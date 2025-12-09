const students = [
    {name: 'Nga', score: 9.5,},
    {name: 'Phương', score: 8.0,},
    {name: 'Ly', score: 6.5,},
    {name: 'Minh', score: 7.0,},
    {name: 'An', score: 5.5}
]
console.log(students)

const filterStudents = (list, threshold) => {
    return list.filter(student => student.score > threshold);
};

console.log(filterStudents(students, 7));

const getAverageScore = (list) => {
    const totalScore = list.reduce((sum, student) => sum + student.score, 0);
    return totalScore / list.length;
}
console.log('Average Score:', getAverageScore(students));
console.log('Good Students:', filterStudents(students, 8));