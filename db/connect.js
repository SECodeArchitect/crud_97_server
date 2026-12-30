const mongoose = require ('mongoose')
function connectDB() {
    mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log(`DB connected successfully with ${mongoose.connection.host}`)
    })
    .catch((err) => {
        console.log(`error in db connection :${err}`)
    })
}
module.exports = connectDB