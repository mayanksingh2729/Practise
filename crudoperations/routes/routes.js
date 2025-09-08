const express=require('express')
const { getAll, create, edit, del } = require('../controller/controller')
const router=express.Router()

router.route('/create').post(create)
router.route('/getAll').get(getAll)
router.route('/edit/:id').put(edit)
router.route('/delete/:id').delete(del)

module.exports=router