// const  cookieparser=require('cookie-parser')
// const express=require('express')
// const app = express()
// const bcrypt=require('bcrypt')
// const  jwt=require('jsonwebtoken')

// app.use(cookieparser())

// // app.get("/", function(req,res){
// //     res.cookie("name","muzafar")
// //     res.send("Done")
// // })

// // app.get("/", function(req,res){
// // bcrypt.compare("polo", "$2b$10$ef9WixYIScIwW03.mPomFunPNn/zPmNDHeciXTt60qK4FwWjJ5bMK", function(err, result) {
// //     console.log(result)
// // });
// // })



// app.get("/", function(req,res){
// let token= jwt.sign({email:"muzafar@gmail.com"}, "secret")
//     res.cookie("token", token)
//     res.send("done")

// })



// // app.get("/", function(req,res){
// //    bcrypt.genSalt(10, function(err, salt) {
// //     bcrypt.hash("polo", salt, function(err, hash) {
// //         console.log(hash)

// //     });
// // });
// // })


// app.get("/read", function(req,res){
//   let data=jwt.verify(req.cookies.token, "secret")
//     console.log(data)
// })

// app.listen(3000)


// // polo
// // $2b$10$ef9WixYIScIwW03.mPomFunPNn/zPmNDHeciXTt60qK4FwWjJ5bMK
