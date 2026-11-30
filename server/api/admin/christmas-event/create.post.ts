export default defineEventHandler(async (event) => {

    const body = await readBody(event)

    if (!body.day || !body.url || body.checked || body.checked === undefined || body.checked === null) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Données invalides',
            message: 'Veuillez vérifier les informations saisies.'
        })
    }

    const christmasEvent = await prisma.christmasEvent.create({
        data: {
            day: body.day,
            url: body.url,

        },
    })

    return christmasEvent
})