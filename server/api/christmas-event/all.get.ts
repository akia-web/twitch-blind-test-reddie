
import { Prisma } from "~/generated/prisma/client"

export default defineEventHandler(async (event) => {
    const user = await getUserFromSession(event)

    const where: Prisma.ChristmasEventWhereInput = {}
    const now = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Paris',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date())


    if (!user || (user.role !== 'ADMIN' && user.role !== 'ARTISTE')) {
        const startDate = '2026-12-01'
        const endDate = '2027-01-01'

        if (now < startDate) {
            where.day = { lte: 0 }
        } else if (now < endDate) {
            where.day = { lte: Number(now.slice(8, 10)) }
        }
    }

    return await prisma.christmasEvent.findMany({
        where,
        orderBy: {
            day: 'asc'
        }
    })
})
