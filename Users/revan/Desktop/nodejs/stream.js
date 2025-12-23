let fs = require('fs')
let read = fs.createReadStream('data.txt')
read.on('data',chunk=>{
    console.log(chunk.toString())
})