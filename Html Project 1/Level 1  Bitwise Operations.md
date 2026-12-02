##### **Level 1 : Bitwise Operations**



function bitwiseAND(a,b) {

&#x20;   return a \& b;

}



function bitwiseOR(a,b) {

&#x20;   return a | b;

}



function bitwiseXOR(a,b) {

&#x20;   return a ^ b;

}



console.log(bitwiseAND(6,23).toString(2))



console.log(bitwiseOR(6,23).toString(2))



console.log(bitwiseXOR(6,23).toString(2))





##### **Level 2 : A Redundant Function**



const redundant = (str) => () => str;



const f1 = redundant("apple")



console.log(f1())



const f2 = redundant("pear")



console.log(f2())



const f3 = redundant("")



console.log(f3())



##### **Level 3 : Get Notes Distribution**





function getNotesDistribution(students) {

&#x20; const validNotes =students.flatMap((x) => x.notes).filter((y) => y>0 \&\& y<6);



&#x20; return students.reduce((distribution, student) => {

&#x20;   student.notes.forEach((note) => {

&#x20;     if (validNotes.includes(note)) {

&#x20;       distribution\[note] = (distribution\[note] || 0) + 1;

&#x20;     }

&#x20;   });

&#x20;   return distribution;

&#x20; }, {});

}



// Example usage:

const students = \[

&#x20; {

&#x20;   "name": "Steve",

&#x20;   "notes": \[5, 5, 3, -1, 6]

&#x20; },

&#x20; {

&#x20;   "name": "John",

&#x20;   "notes": \[3, 2, 5, 0, -3]

&#x20; }

];



console.log(getNotesDistribution(students));











