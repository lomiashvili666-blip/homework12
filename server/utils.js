const fs = require('fs/promises')

async function readFile(filePath, isParsed) {
    const data = await fs.readFile(filePath, 'utf-8')
    return isParsed ? JSON.parse(data) : data
}

async function writeFile(filePath, data) {
    await fs.writeFile(filePath, typeof data === 'string' ? data : JSON.stringify(data))
    console.log('writed successfully')
}


module.exports = { readFile, writeFile }