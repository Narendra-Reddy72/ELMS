const app = require('./app');

const port = process.env.PORT ||3000

app.listen(port,()=>{
    console.log(`my server is running on ${port}`)
})