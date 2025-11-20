import { Schema, model, Types } from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new Schema({
  username: {
    type: String,
    unique: true,
    required: true,
  },

  password: {
    type: String,
    required: true,
    minlength: 6,
  },

  name: String,
  surname: String,
  avatar: {
    type: Types.ObjectId,
    ref: 'File',
  },
})

userSchema.pre('save', async function (next) {
  try {
    if (!this.isModified('password')) {
      return next()
    }
    const hashedPassword = await hashPasswordFunction(this.password)
    this.password = hashedPassword
    return next()
  } catch (error) {
    return next(error)
  }
})

const hashPasswordFunction = async function (password) {
  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash(password, salt)
  return hashedPassword
}

const User = model('User', userSchema)

export default User
