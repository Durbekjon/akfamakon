import { Router } from 'express'
import Responser from '../utils/responser.js'
import JwtController from '../controllers/jwt.controller.js'
import User from '../models/User.js'
import bcrypt from 'bcrypt'
import AuthMiddleware from '../middleware/auth.middleware.js'

const responser = new Responser()
const router = Router()

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body

    // Agar body to'liq emas bo'lsa, xatolik qaytarilsin
    if (!username || !password) {
      return responser.res(res, 400, false, 'Missing required fields')
    }

    // User borligini tekshirish
    const existUser = await User.findOne({ username })
    if (existUser) {
      return responser.res(res, 400, false, 'User allready exist')
    }

    // Yangi User yaratish
    const newUser = new User({
      username,
      password,
    })
    await newUser.save()
    // JWT kontrolleridan token olish
    const token = JwtController.signUser(newUser.id)

    // Responseni sozlash
    const data = newUser.toObject()

    delete data.password

    // Responseni qaytarish
    return responser.res(res, 201, { data, token })
  } catch (error) {
    console.log(error)
    responser.errorHandler(res, error)
  }
})

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return responser.res(res, 400, false, 'Missing required fields')
    }

    const user = await User.findOne({ username })

    if (!user) {
      return responser.res(res, 404, false, 'User not found')
    }

    const passwordMatches = await bcrypt.compare(password, user.password)

    if (!passwordMatches) {
      return responser.res(res, 401, false, 'Incorrect password')
    }

    const token = JwtController.signUser(user.id)

    const data = user.toObject()
    delete data.password

    return responser.res(res, 200, { data, token })
  } catch (error) {
    return responser.errorHandler(res, error)
  }
})

router.put('/change-password', AuthMiddleware, async (req, res) => {
  try {
    const u = req.user

    const { oldPassword, newPassword } = req.body

    const checkPassword = await bcrypt.compare(oldPassword, u.password)

    if (!checkPassword) {
      return responser.res(res, 401, false, 'Incorrect password')
    }

    const salt = await bcrypt.genSalt(10)
    const hashedNewPassword = await bcrypt.hash(newPassword, salt)

    await User.findByIdAndUpdate(
      u.id,
      { password: hashedNewPassword },
      { new: true }
    )

    return responser.res(res, 200, false, 'Password updated successfully')
  } catch (error) {
    return responser.res(res, error)
  }
})

router.put('/', AuthMiddleware, async (req, res) => {
  try {
    const u = req.user
    const { name, surname, avatar } = req.body

    const updatedUser = await User.findByIdAndUpdate(
      u.id,
      {
        name,
        surname,
        avatar,
      },
      { new: true }
    )

    const data = updatedUser.toObject()

    delete data.password

    return responser.res(res, 200, data)
  } catch (error) {
    return responser.errorHandler(res, error)
  }
})

router.get('/my-data', AuthMiddleware, async (req, res) => {
  try {
    const user = req.user.toObject()

    delete user.password

    return responser.res(res, 200, user)
  } catch (error) {
    console.log(error)
    return responser.errorHandler(res, error)
  }
})

export default router
