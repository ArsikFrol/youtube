import { prisma } from "../src/lib/prisma"
import { channels, comments, profiles, reactions, search, subscriptions, videos } from "./constants"


async function up() {
    console.log('Начинаем заполнение базы данных...')

    const createdProfiles = await prisma.profile.createManyAndReturn({
        data: profiles,
    })

    const profileIdByUserName = new Map(
        createdProfiles.map((p) => [p.userName, p.profileId]),
    )

    const channelsWithOwner = channels.map((ch) => {
        const ownerId = profileIdByUserName.get(ch.userName)

        if (!ownerId) {
            throw new Error(
                `Профиль с userName="${ch.userName}" не найден. ` +
                `Канал "${ch.channelName}" не может быть создан.`,
            )
        }

        return {
            channelName: ch.channelName,
            userName: ch.userName,
            subscribers: ch.subscribers,
            description: ch.description,
            logo: ch.logo,
            ownerId,
            preview: ch.preview
        }
    })

    const createdChannels = await prisma.channel.createManyAndReturn({
        data: channelsWithOwner,
    })

    const channelIdByUserName = new Map(
        createdChannels.map((c) => [c.userName, c.channelId]),
    )

    const videosWithCreator = videos.map((v) => {
        const creatorId = channelIdByUserName.get(v.userNameCreator)

        if (!creatorId) {
            throw new Error(
                `Канал "${v.userNameCreator}" не найден. ` +
                `Видео "${v.title}" не может быть создано.`,
            )
        }

        return {
            slug: v.slug,
            preview: v.preview,
            title: v.title,
            description: v.description,
            views: v.views,
            creatorId,
        }
    })

    const createdVideos = await prisma.video.createManyAndReturn({
        data: videosWithCreator,
    })

    const videoIdBySlug = new Map(
        createdVideos.map((v) => [v.slug, v.videoId]),
    )

    const subscriptionsData = subscriptions.map((s) => {
        const profileId = profileIdByUserName.get(s.profileUserName)
        const channelId = channelIdByUserName.get(s.channelUserName)

        if (!profileId) throw new Error(`Профиль "${s.profileUserName}" не найден`)
        if (!channelId) throw new Error(`Канал "${s.channelUserName}" не найден`)

        return {
            profileId,
            channelId,
            notification: s.notification,
        }
    })

    await prisma.subscription.createMany({ data: subscriptionsData })

    const commentsData = comments.map((c) => {
        const writerId = profileIdByUserName.get(c.writerUserName)
        const videoId = videoIdBySlug.get(c.videoSlug)

        if (!writerId) {
            throw new Error(
                `Профиль "${c.writerUserName}" не найден. ` +
                `Комментарий "${c.text}" не может быть создан.`,
            )
        }
        if (!videoId) {
            throw new Error(
                `Видео "${c.videoSlug}" не найдено. ` +
                `Комментарий "${c.text}" не может быть создан.`,
            )
        }

        return {
            text: c.text,
            writerId,
            videoId,
        }
    })

    await prisma.comment.createMany({ data: commentsData })

    await prisma.search.createMany({
        data: search,
    })
    /* 
    
    
        await prisma.reaction.createMany({
            data: reactions
        })
    */

    console.log('Seeding завершён успешно!')
}

async function down() {

    await prisma.search.deleteMany()
    await prisma.reaction.deleteMany()
    await prisma.comment.deleteMany()
    await prisma.video.deleteMany()
    await prisma.subscription.deleteMany()
    await prisma.channel.deleteMany()
    await prisma.profile.deleteMany()

    console.log('База данных очищена')
}

async function main() {
    try {
        await down()
        await up()
    } catch (error) {
        console.error('❌ Ошибка при заполнении базы:', error)
        process.exit(1)
    } finally {
        await prisma.$disconnect()
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });