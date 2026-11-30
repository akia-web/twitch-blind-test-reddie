
import { Prisma } from "~/generated/prisma/client"

export default defineEventHandler(async (event) => {
    const user = await getUserFromSession(event)

    const where: Prisma.ChristmasEventWhereInput = {}


    if (!user || user.role !== 'ADMIN' && user.role !== 'ARTISTE') {
        where.day = {
            lte: new Date().getDate()
        }
    }

    return await prisma.christmasEvent.findMany({
        where,
        orderBy: {
            day: 'asc'
        }
    })
})
