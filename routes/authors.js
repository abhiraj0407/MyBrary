const express = require('express')
const author = require('../models/author')
const router = express.Router()

router.get('/', async (req, res) => {
    let searchOptions={}
    if(req.query.name != null && req.query.name != ''){
        searchOptions.name=new RegExp(req.query.name, 'i')
    }
    try{
        const authors=await author.find({searchOptions})
        res.render('authors/index' , {
            authors:authors,searchOptions:req.query})

    } catch{
        res.redirect('/')

    }
   
})

router.get('/new', async (req, res) => {
    res.render('authors/new', { author: new author() })
})

router.post('/', async (req, res) => {
    const newAuthor = new author({
        name: req.body.name
    })
    try{
        await newAuthor.save()
        res.redirect(`/authors/${newAuthor.id}`)

    } catch{
        res.render('authors/new',{
            author:newAuthor,
            errorMessage:'Error creating Author'
        })
    }
})

router.get('/:id', async (req, res) => {
    try{
        const Author = await author.findById(req.params.id)
        if(Author == null){
            res.redirect('/')
        } else {
            res.render('authors/show', { author: Author })
        }
    } catch{
        res.redirect('/')
    }
})

module.exports = router