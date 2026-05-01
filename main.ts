const input = await Deno.readTextFile("./input.txt").then( (text) => text.split(/\r?\n/));
let safeCount = 0;

input.forEach( (report) => {
  let bin = "";
  let asc: boolean;

  report.split(/\s+/).reduce( (acc, curr) => {
    // detect initial direction (true = ascending; false = descending)
    if (asc === undefined) {
      asc = +acc < +curr;
    }

    if ((asc && +acc > +curr) || (!asc && +acc < +curr)) {
      bin += 1;
      return curr;
    }

    const diff = Math.abs(+acc - +curr);
    if ((diff > 3 || diff < 1)) {
      // add bit to the binary signal indicating an error
      bin += 1;
      return curr;
    }

    bin += 0;
    return curr;
  })

  if (parseInt(bin, 2) == 0) {
    // 0 errors, safe!
    safeCount++;
  }

})

console.log(`Reports processed: ${input.length}`)
console.log(`Safe report count: ${safeCount}`)

