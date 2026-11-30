import prisma from '~~/server/utils/prisma'

export default defineEventHandler(async (event) => {
    const sessionId = getCookie(event, 'session-blind-test-quizz-reddie')

    if (sessionId) {
        await prisma.session.delete({
            where: {
                id: sessionId
            }
        })
    }

    deleteCookie(event, 'session-blind-test-quizz-reddie')

    return {
        success: true
    }
})