//Level 1 : Bitwise Operations

function bitwiseAND(a,b) {
    return a & b;
}

function bitwiseOR(a,b) {
    return a | b;
}

function bitwiseXOR(a,b) {
    return a ^ b;
}

console.log(bitwiseAND(6,23).toString(2))

console.log(bitwiseOR(6,23).toString(2))

console.log(bitwiseXOR(6,23).toString(2))


//Level 2 : A Redundant Function

const redundant = (str) => () => str;

const f1 = redundant("apple")

console.log(f1())

const f2 = redundant("pear")

console.log(f2())

const f3 = redundant("")

console.log(f3())

//Level 3 : Get Notes Distribution


function getNotesDistribution(students) {
  const validNotes =students.flatMap((x) => x.notes).filter((y) => y>0 && y<6);

  return students.reduce((distribution, student) => {
    student.notes.forEach((note) => {
      if (validNotes.includes(note)) {
        distribution[note] = (distribution[note] || 0) + 1;
      }
    });
    return distribution;
  }, {});
}

// Example usage:
const students = [
  {
    "name": "Steve",
    "notes": [5, 5, 3, -1, 6]
  },
  {
    "name": "John",
    "notes": [3, 2, 5, 0, -3]
  }
];

console.log(getNotesDistribution(students));
