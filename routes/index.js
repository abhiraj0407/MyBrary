const express =require('express')
const router=express.Router()

router.get('/',(req,res)=>{
    res.render('index.ejs',{title:"My Brary"})
})

module.exports= router