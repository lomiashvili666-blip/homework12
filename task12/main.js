const fs = require('fs')
const path = require('path')

let totalWords = 0
let totalvowels = 0

function readAll(dir) {
    for (const file of fs.readdirSync(dir)) {
        const full = path.join(dir, file)
        const stat = fs.statSync(full)

        if (stat.isDirectory())

            readAll(full)
        else if (file.endsWith('.txt')) {
            const text = fs.readFileSync(full, "utf-8")
            let words = 0, vowels = 0, wordings = false

            for (let tx of text) {
                if (tx !== " " && tx !== '\n' && tx !== '\t') {
                    if (!wordings) { words++, wordings = true }
                } else wordings = false

                if ('აეიოუ'.includes(tx)) vowels++
            }

            totalWords += words
            totalvowels += vowels

        }

    }
}

readAll(__dirname)
console.log('სიტყვები: ', totalWords)
console.log('ხმოვნებიიი : ', totalvowels)