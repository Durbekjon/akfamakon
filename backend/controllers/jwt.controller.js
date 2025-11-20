import JWT from 'jsonwebtoken'
import User from '../models/User.js'
import { secret } from '../config/const.config.js'

export default class JwtController {
  // register user
  static signUser(id, expiresIn = '8h') {
    try {
      const token = JWT.sign(
        {
          userId: id,
        },
        secret,
        {
          expiresIn,
        }
      )
      return token
    } catch (error) {
      console.error('Error signing JWT:', error)
      throw new Error('Failed to sign JWT')
    }
  }

  // check user
  static async verifyUser(token) {
    try {
      const verify = JWT.verify(token, secret)
      const user = await User.findById(verify.userId)
      return user
    } catch (error) {
      return false
    }
  }
}
