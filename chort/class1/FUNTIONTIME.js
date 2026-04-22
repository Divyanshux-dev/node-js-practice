function calculatesum(){
    let a = 0;
    for(let i =0; i<100000000; i++){
        a = a+ i;

    }
    return a;
}
const data1 = new Date()

const before = data1.getTime()
console.log(before)
calculatesum()
const data2 = new Date()
const after = data2.getTime()

console.log(after)
const timetaken = after - before 
console.log(timetaken)


