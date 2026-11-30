export default defineEventHandler(async (event) => {
    const id = Number(getRouterParam(event, 'id'))

    const body = await readBody(event)

    if (!body.day || !body.url || body.checked || body.checked === undefined || body.checked === null) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Données invalides',
            message: 'Veuillez vérifier les informations saisies.'
        })
    }

    const searchChristmasEvent = await prisma.christmasEvent.findUnique({
        where: {
            id
        }
    })

    if (!searchChristmasEvent) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Données non trouvees',
            message: 'video non trouvee'
        })
    }

    const christmasEvent = await prisma.christmasEvent.update({
        where: {
            id
        },
        data: {
            day: body.day,
            url: body.url,
        }
    })

    return christmasEvent
})