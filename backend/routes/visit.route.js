import { Router } from 'express'
import Responser from '../utils/responser.js'
import Visit from '../models/Visit.js'

const router = Router()
const responser = new Responser()
let data = null
router.post('/add', async (req, res) => {
  try {
    const date = new Date()
    const year = date.getFullYear()
    const month = date.getMonth() // Months are zero-indexed, so no need to add 1

    // Calculate the start and end dates for the current month
    let startDate = new Date(year, month, 1)
    let endDate = new Date(year, month + 1, 1)

    // Find the record for the current month
    const dbMonth = await Visit.findOne({
      date: { $gte: startDate, $lt: endDate },
    })

    if (!dbMonth) {
      startDate = new Date(year, month - 1, 1)
      endDate = new Date(year, month, 1)
      // Clear visits of the previous month if the new month has started
      await Visit.updateMany(
        {
          date: { $gte: startDate, $lt: startDate },
        },
        { $set: { visits: [] } }
      )

      // If no record for the current month exists, create a new one
      const newMonth = new Visit({ count: 1, date, visits: [date] })
      await newMonth.save()
      data = null
      return responser.res(res, 201, newMonth)
    } else {
      // If a record for the current month exists, increment the count and add the visit date
      dbMonth.count += 1
      dbMonth.visits.push(date)
      await dbMonth.save()
      data = null
      return responser.res(res, 200, dbMonth)
    }
  } catch (error) {
    console.log(error)
    return responser.errorHandler(res, error)
  }
})

router.get('/', async (req, res) => {
  try {
    if (data) {
      return responser.res(res, 200, data)
    }
    data = await Visit.find()

    return responser.res(res, 200, data)
  } catch (error) {
    return responser.errorHandler(res, error)
  }
})

export default router
