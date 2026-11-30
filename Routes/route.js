
const express = require("express")
const userController = require('../Controllers/userController')
const authMiddleware = require('../Middleware/authMiddleware')
const adminMiddleware = require('../Middleware/adminMiddleware')
const multerMiddleware = require("../Middleware/multerMiddleware")
const bookController = require('../Controllers/bookController')


//creates a new route 
const router = new express.Router()



//unauthorized controller
//register
router.post('/register',userController.registerController)

//login
router.post('/login',userController.loginController)

//google login
router.post('/google-login',userController.googleLoginController)

//get home books
router.get('/home-books',bookController.getHomeBooksController)




//authorized users
//edit user
//here we are using put to update the whole content in the profile 
//to update one or two line we use patch: patch doesnot update the whole content 
router.put('/edit-user/:id',authMiddleware,multerMiddleware.single('profilePic'),userController.editUserController)

//add books
router.post('/books', authMiddleware,multerMiddleware.array('uploadImages',3),bookController.addBookController)

//get books page
router.get('/all-books', authMiddleware,bookController.getBooksPageController)

//user books
router.get('/user-books', authMiddleware,bookController.userUploadController)

//purchased books
router.get('/bought-books', authMiddleware,bookController.userBoughtController)

//remove books
router.delete('/books/:id', authMiddleware,bookController.removeBooksController)

//view Book
router.get('/view-books/:id', authMiddleware,bookController.viewBookController)

//buy-book
router.put('/books/:id/buy',authMiddleware,bookController.bookPaymentController)

//book-ai
router.post('/books-ai',authMiddleware,bookController.generateBookAIController)



//authorized admin
router.put('/profile/:id',adminMiddleware,multerMiddleware.single('profilePic'),userController.editUserController)

//all-books
router.get('/books-list',adminMiddleware,bookController.getAllBookController)

//all-users
router.get('/users-list',adminMiddleware,userController.getAllUsersController)

//update status
router.put('/status/:id',adminMiddleware,bookController.updateBookStatusController)







//export the whole content so we are using this
module.exports = router