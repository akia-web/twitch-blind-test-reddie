
import { Prisma } from "~/generated/prisma/client"

export default defineEventHandler(async (event) => {
    const user = await getUserFromSession(event)

    const where: Prisma.ChristmasEventWhereInput = {}
    const now = new Date()
    console.log('Date serveur :', now.toISOString())
    console.log('Heure UTC :', now.getUTCHours())
    console.log('Heure locale serveur :', now.getHours())
    console.log('Fuseau :', Intl.DateTimeFormat().resolvedOptions().timeZone)

    if (!user || (user.role !== 'ADMIN' && user.role !== 'ARTISTE')) {
        const startDate = new Date(2026, 11, 1)
        const endDate = new Date(2027, 0, 1)

        if (now < startDate) {
            where.day = { lte: 0 }
        } else if (now < endDate) {
            where.day = { lte: now.getDate() }
        }
    }

    return await prisma.christmasEvent.findMany({
        where,
        orderBy: {
            day: 'asc'
        }
    })
})
