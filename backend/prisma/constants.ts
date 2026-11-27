import { Notifications } from "../src/generated/prisma/enums"
import { SubscriptionModel, ChannelModel, CommentModel, ProfileModel, ReactionModel, VideoModel } from "../src/generated/prisma/models"

type ProfileSeed = {
    avatar: string
    profileName: string
    userName: string,
    email: string,
    password: string
}

export const profiles: ProfileSeed[] = [
    { password: '', email: '1', userName: 'alice_vlogs', avatar: 'https://i.pravatar.cc/150?img=1', profileName: 'Alice Johnson' },
    { password: '', email: '2', userName: 'bob_tech', avatar: 'https://i.pravatar.cc/150?img=2', profileName: 'Bob Smith' },
    { password: '', email: '3', userName: 'charlie_gaming', avatar: 'https://i.pravatar.cc/150?img=3', profileName: 'Charlie Brown' },
    { password: '', email: '4', userName: 'diana_diy', avatar: 'https://i.pravatar.cc/150?img=4', profileName: 'Diana Williams' },
    { password: '', email: '5', userName: 'eve_science', avatar: 'https://i.pravatar.cc/150?img=5', profileName: 'Eve Davis' },
    { password: '', email: '6', userName: 'frank_music', avatar: 'https://i.pravatar.cc/150?img=6', profileName: 'Frank Miller' },
    { password: '', email: '7', userName: 'grace_fitness', avatar: 'https://i.pravatar.cc/150?img=7', profileName: 'Grace Lee' },
    { password: '', email: '8', userName: 'henry_cooking', avatar: 'https://i.pravatar.cc/150?img=8', profileName: 'Henry Wilson' },
    { password: '', email: '9', userName: 'ivy_art', avatar: 'https://i.pravatar.cc/150?img=9', profileName: 'Ivy Martinez' },
    { password: '', email: '10', userName: 'jack_travel', avatar: 'https://i.pravatar.cc/150?img=10', profileName: 'Jack Anderson' },
    { password: '', email: '11', userName: 'kate_books', avatar: 'https://i.pravatar.cc/150?img=11', profileName: 'Kate Thompson' },
    { password: '', email: '12', userName: 'leo_sports', avatar: 'https://i.pravatar.cc/150?img=12', profileName: 'Leo Garcia' },
    { password: '', email: '13', userName: 'mia_fashion', avatar: 'https://i.pravatar.cc/150?img=13', profileName: 'Mia Rodriguez' },
    { password: '', email: '14', userName: 'noah_gaming', avatar: 'https://i.pravatar.cc/150?img=14', profileName: 'Noah Lewis' },
    { password: '', email: '15', userName: 'olivia_diy', avatar: 'https://i.pravatar.cc/150?img=15', profileName: 'Olivia Walker' },
    { password: '', email: '16', userName: 'paul_science', avatar: 'https://i.pravatar.cc/150?img=16', profileName: 'Paul Hall' },
    { password: '', email: '17', userName: 'quinn_tech', avatar: 'https://i.pravatar.cc/150?img=17', profileName: 'Quinn Young' },
    { password: '', email: '18', userName: 'ruby_vlogs', avatar: 'https://i.pravatar.cc/150?img=18', profileName: 'Ruby King' },
    { password: '', email: '19', userName: 'sam_photography', avatar: 'https://i.pravatar.cc/150?img=19', profileName: 'Sam Wright' },
    { password: '', email: '20', userName: 'tina_dance', avatar: 'https://i.pravatar.cc/150?img=20', profileName: 'Tina Scott' },
]

type ChannelSeed = {
    channelName: string
    userName: string
    subscribers: number
    description: string
    logo: string,
    preview: string,
}

export const channels: ChannelSeed[] = [
    { channelName: 'Alice Vlogs', userName: 'alice_vlogs', subscribers: 0, description: 'Travel and lifestyle vlogs', logo: 'https://i.pravatar.cc/150?img=1', preview: 'https://loremflickr.com/1280/720/travel,vlog?lock=101' },
    { channelName: 'Bob Tech', userName: 'bob_tech', subscribers: 0, description: 'Tech reviews and tutorials', logo: 'https://i.pravatar.cc/150?img=2', preview: 'https://loremflickr.com/1280/720/technology,gadgets?lock=102' },
    { channelName: 'Charlie Gaming', userName: 'charlie_gaming', subscribers: 0, description: 'Gaming montages and streams', logo: 'https://i.pravatar.cc/150?img=3', preview: 'https://loremflickr.com/1280/720/gaming,esports?lock=103' },
    { channelName: 'Diana DIY', userName: 'diana_diy', subscribers: 0, description: 'DIY projects and crafts', logo: 'https://i.pravatar.cc/150?img=4', preview: 'https://loremflickr.com/1280/720/crafts,handmade?lock=104' },
    { channelName: 'Eve Science', userName: 'eve_science', subscribers: 0, description: 'Science experiments and facts', logo: 'https://i.pravatar.cc/150?img=5', preview: 'https://loremflickr.com/1280/720/science,laboratory?lock=105' },
    { channelName: 'Frank Music', userName: 'frank_music', subscribers: 0, description: 'Music covers and originals', logo: 'https://i.pravatar.cc/150?img=6', preview: 'https://loremflickr.com/1280/720/music,studio?lock=106' },
    { channelName: 'Grace Fitness', userName: 'grace_fitness', subscribers: 0, description: 'Workouts and healthy living', logo: 'https://i.pravatar.cc/150?img=7', preview: 'https://loremflickr.com/1280/720/fitness,gym?lock=107' },
    { channelName: 'Henry Cooking', userName: 'henry_cooking', subscribers: 0, description: 'Recipes and cooking tips', logo: 'https://i.pravatar.cc/150?img=8', preview: 'https://loremflickr.com/1280/720/cooking,kitchen?lock=108' },
    { channelName: 'Ivy Art', userName: 'ivy_art', subscribers: 0, description: 'Digital art and tutorials', logo: 'https://i.pravatar.cc/150?img=9', preview: 'https://loremflickr.com/1280/720/art,painting?lock=109' },
    { channelName: 'Jack Travel', userName: 'jack_travel', subscribers: 0, description: 'Travel guides and vlogs', logo: 'https://i.pravatar.cc/150?img=10', preview: 'https://loremflickr.com/1280/720/travel,mountains?lock=110' },
    { channelName: 'Kate Books', userName: 'kate_books', subscribers: 0, description: 'Book reviews and recommendations', logo: 'https://i.pravatar.cc/150?img=11', preview: 'https://loremflickr.com/1280/720/books,library?lock=111' },
    { channelName: 'Leo Sports', userName: 'leo_sports', subscribers: 0, description: 'Sports highlights and analysis', logo: 'https://i.pravatar.cc/150?img=12', preview: 'https://loremflickr.com/1280/720/sports,stadium?lock=112' },
    { channelName: 'Mia Fashion', userName: 'mia_fashion', subscribers: 0, description: 'Fashion and style tips', logo: 'https://i.pravatar.cc/150?img=13', preview: 'https://loremflickr.com/1280/720/fashion,style?lock=113' },
    { channelName: 'Noah Gaming', userName: 'noah_gaming', subscribers: 0, description: 'Gameplay and reviews', logo: 'https://i.pravatar.cc/150?img=14', preview: 'https://loremflickr.com/1280/720/videogames,controller?lock=114' },
    { channelName: 'Olivia DIY', userName: 'olivia_diy', subscribers: 0, description: 'Home decor and DIY', logo: 'https://i.pravatar.cc/150?img=15', preview: 'https://loremflickr.com/1280/720/interior,decor?lock=115' },
    { channelName: 'Paul Science', userName: 'paul_science', subscribers: 0, description: 'Science explained simply', logo: 'https://i.pravatar.cc/150?img=16', preview: 'https://loremflickr.com/1280/720/space,universe?lock=116' },
    { channelName: 'Quinn Tech', userName: 'quinn_tech', subscribers: 0, description: 'Gadgets and tech news', logo: 'https://i.pravatar.cc/150?img=17', preview: 'https://loremflickr.com/1280/720/computer,code?lock=117' },
    { channelName: 'Ruby Vlogs', userName: 'ruby_vlogs', subscribers: 0, description: 'Daily life and vlogs', logo: 'https://i.pravatar.cc/150?img=18', preview: 'https://loremflickr.com/1280/720/city,daily?lock=118' },
    { channelName: 'Sam Photography', userName: 'sam_photography', subscribers: 0, description: 'Photography tips and shots', logo: 'https://i.pravatar.cc/150?img=19', preview: 'https://loremflickr.com/1280/720/photography,camera?lock=119' },
    { channelName: 'Tina Dance', userName: 'tina_dance', subscribers: 0, description: 'Dance tutorials and performances', logo: 'https://i.pravatar.cc/150?img=20', preview: 'https://loremflickr.com/1280/720/dance,performance?lock=120' },
];

type SubscriptionSeed = {
    profileUserName: string
    channelUserName: string
    notification: Notifications
}

export const subscriptions: SubscriptionSeed[] = profiles.flatMap((profile) =>
    channels.slice(0, 10).map((channel) => ({
        profileUserName: profile.userName,
        channelUserName: channel.userName,
        notification: 'ALL' as const,
    })),
)

type VideoSeed = {
    slug: string
    preview: string;
    title: string;
    description: string;
    views: number;
    userNameCreator: string;
}

export const videos: VideoSeed[] = [
    { slug: 'amazing-sunset', preview: 'https://picsum.photos/seed/1/640/360', title: 'Amazing Sunset Amazing Sunset Amazing Sunset Amazing Sunset', description: 'Beautiful sunset over the ocean', views: 1200, userNameCreator: 'alice_vlogs' },
    { slug: 'city-night-lights', preview: 'https://picsum.photos/seed/2/640/360', title: 'City Night Lights', description: 'Night view of the city skyline', views: 2500, userNameCreator: 'alice_vlogs' },
    { slug: 'mountain-hiking', preview: 'https://picsum.photos/seed/3/640/360', title: 'Mountain Hiking', description: 'Hiking in the Rocky Mountains', views: 4500, userNameCreator: 'alice_vlogs' },
    { slug: 'cooking-pasta', preview: 'https://picsum.photos/seed/4/640/360', title: 'Cooking Pasta', description: 'How to make perfect pasta', views: 3100, userNameCreator: 'alice_vlogs' },
    { slug: 'gaming-montage', preview: 'https://picsum.photos/seed/5/640/360', title: 'Gaming Montage', description: 'Best moments from my gaming sessions', views: 8900, userNameCreator: 'bob_tech' },
    { slug: 'travel-vlog-paris', preview: 'https://picsum.photos/seed/6/640/360', title: 'Travel Vlog: Paris', description: 'Exploring the streets of Paris', views: 5600, userNameCreator: 'bob_tech' },
    { slug: 'diy-furniture', preview: 'https://picsum.photos/seed/7/640/360', title: 'DIY Furniture', description: 'Building a wooden table from scratch', views: 980, userNameCreator: 'bob_tech' },
    { slug: 'meditation-guide', preview: 'https://picsum.photos/seed/8/640/360', title: 'Meditation Guide', description: '10-minute meditation for beginners', views: 750, userNameCreator: 'bob_tech' },
    { slug: 'science-experiments', preview: 'https://picsum.photos/seed/9/640/360', title: 'Science Experiments', description: 'Fun experiments you can do at home', views: 7200, userNameCreator: 'bob_tech' },
    { slug: 'fitness-workout', preview: 'https://picsum.photos/seed/10/640/360', title: 'Fitness Workout', description: 'Full body workout at home', views: 4300, userNameCreator: 'bob_tech' },
]

type CommentSeed = {
    text: string;
    writerUserName: string;
    videoSlug: string;
}

export const comments: CommentSeed[] = [
    { text: 'Отличное видео! 🔥', writerUserName: 'bob_tech', videoSlug: 'amazing-sunset' },
    { text: 'Спасибо, очень полезно', writerUserName: 'charlie_gaming', videoSlug: 'amazing-sunset' },
    { text: 'А где это снято?', writerUserName: 'diana_diy', videoSlug: 'amazing-sunset' },
    { text: 'Круто, подписался!', writerUserName: 'eve_science', videoSlug: 'amazing-sunset' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'frank_music', videoSlug: 'amazing-sunset' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'city-night-lights' },
    { text: 'Спасибо, очень полезно', writerUserName: 'charlie_gaming', videoSlug: 'city-night-lights' },
    { text: 'А где это снято?', writerUserName: 'diana_diy', videoSlug: 'city-night-lights' },
    { text: 'Круто, подписался!', writerUserName: 'eve_science', videoSlug: 'city-night-lights' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'frank_music', videoSlug: 'city-night-lights' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'mountain-hiking' },
    { text: 'Спасибо, очень полезно', writerUserName: 'bob_tech', videoSlug: 'mountain-hiking' },
    { text: 'А где это снято?', writerUserName: 'diana_diy', videoSlug: 'mountain-hiking' },
    { text: 'Круто, подписался!', writerUserName: 'eve_science', videoSlug: 'mountain-hiking' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'frank_music', videoSlug: 'mountain-hiking' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'cooking-pasta' },
    { text: 'Спасибо, очень полезно', writerUserName: 'bob_tech', videoSlug: 'cooking-pasta' },
    { text: 'А где это снято?', writerUserName: 'charlie_gaming', videoSlug: 'cooking-pasta' },
    { text: 'Круто, подписался!', writerUserName: 'eve_science', videoSlug: 'cooking-pasta' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'frank_music', videoSlug: 'cooking-pasta' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'gaming-montage' },
    { text: 'Спасибо, очень полезно', writerUserName: 'bob_tech', videoSlug: 'gaming-montage' },
    { text: 'А где это снято?', writerUserName: 'diana_diy', videoSlug: 'gaming-montage' },
    { text: 'Круто, подписался!', writerUserName: 'eve_science', videoSlug: 'gaming-montage' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'frank_music', videoSlug: 'gaming-montage' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'travel-vlog-paris' },
    { text: 'Спасибо, очень полезно', writerUserName: 'bob_tech', videoSlug: 'travel-vlog-paris' },
    { text: 'А где это снято?', writerUserName: 'charlie_gaming', videoSlug: 'travel-vlog-paris' },
    { text: 'Круто, подписался!', writerUserName: 'diana_diy', videoSlug: 'travel-vlog-paris' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'frank_music', videoSlug: 'travel-vlog-paris' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'diy-furniture' },
    { text: 'Спасибо, очень полезно', writerUserName: 'bob_tech', videoSlug: 'diy-furniture' },
    { text: 'А где это снято?', writerUserName: 'charlie_gaming', videoSlug: 'diy-furniture' },
    { text: 'Круто, подписался!', writerUserName: 'eve_science', videoSlug: 'diy-furniture' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'frank_music', videoSlug: 'diy-furniture' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'meditation-guide' },
    { text: 'Спасибо, очень полезно', writerUserName: 'bob_tech', videoSlug: 'meditation-guide' },
    { text: 'А где это снято?', writerUserName: 'charlie_gaming', videoSlug: 'meditation-guide' },
    { text: 'Круто, подписался!', writerUserName: 'diana_diy', videoSlug: 'meditation-guide' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'eve_science', videoSlug: 'meditation-guide' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'science-experiments' },
    { text: 'Спасибо, очень полезно', writerUserName: 'bob_tech', videoSlug: 'science-experiments' },
    { text: 'А где это снято?', writerUserName: 'charlie_gaming', videoSlug: 'science-experiments' },
    { text: 'Круто, подписался!', writerUserName: 'diana_diy', videoSlug: 'science-experiments' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'frank_music', videoSlug: 'science-experiments' },
    { text: 'Отличное видео! 🔥', writerUserName: 'alice_vlogs', videoSlug: 'fitness-workout' },
    { text: 'Спасибо, очень полезно', writerUserName: 'bob_tech', videoSlug: 'fitness-workout' },
    { text: 'А где это снято?', writerUserName: 'charlie_gaming', videoSlug: 'fitness-workout' },
    { text: 'Круто, подписался!', writerUserName: 'diana_diy', videoSlug: 'fitness-workout' },
    { text: 'Это лучшее, что я видел сегодня', writerUserName: 'eve_science', videoSlug: 'fitness-workout' },
]

export const reactions: ReactionModel[] = [
    { reactionId: 'reaction_1', reactionType: 'LIKE', profileId: 'profile_2', videoId: 'video_1', createdAt: new Date('2024-01-21'), updatedAt: new Date('2024-01-21') },
    { reactionId: 'reaction_2', reactionType: 'LIKE', profileId: 'profile_3', videoId: 'video_1', createdAt: new Date('2024-01-22'), updatedAt: new Date('2024-01-22') },
    { reactionId: 'reaction_3', reactionType: 'LIKE', profileId: 'profile_4', videoId: 'video_1', createdAt: new Date('2024-01-23'), updatedAt: new Date('2024-01-23') },
    { reactionId: 'reaction_4', reactionType: 'DISLIKE', profileId: 'profile_5', videoId: 'video_1', createdAt: new Date('2024-01-24'), updatedAt: new Date('2024-01-24') },
    { reactionId: 'reaction_5', reactionType: 'LIKE', profileId: 'profile_2', videoId: 'video_2', createdAt: new Date('2024-02-02'), updatedAt: new Date('2024-02-02') },
    { reactionId: 'reaction_6', reactionType: 'LIKE', profileId: 'profile_3', videoId: 'video_2', createdAt: new Date('2024-02-03'), updatedAt: new Date('2024-02-03') },
    { reactionId: 'reaction_7', reactionType: 'LIKE', profileId: 'profile_5', videoId: 'video_2', createdAt: new Date('2024-02-04'), updatedAt: new Date('2024-02-04') },
    { reactionId: 'reaction_8', reactionType: 'DISLIKE', profileId: 'profile_4', videoId: 'video_2', createdAt: new Date('2024-02-05'), updatedAt: new Date('2024-02-05') },
    { reactionId: 'reaction_9', reactionType: 'LIKE', profileId: 'profile_1', videoId: 'video_3', createdAt: new Date('2024-02-26'), updatedAt: new Date('2024-02-26') },
    { reactionId: 'reaction_10', reactionType: 'LIKE', profileId: 'profile_3', videoId: 'video_3', createdAt: new Date('2024-02-27'), updatedAt: new Date('2024-02-27') },
    { reactionId: 'reaction_11', reactionType: 'LIKE', profileId: 'profile_4', videoId: 'video_3', createdAt: new Date('2024-02-28'), updatedAt: new Date('2024-02-28') },
    { reactionId: 'reaction_12', reactionType: 'LIKE', profileId: 'profile_5', videoId: 'video_3', createdAt: new Date('2024-03-01'), updatedAt: new Date('2024-03-01') },
    { reactionId: 'reaction_13', reactionType: 'DISLIKE', profileId: 'profile_2', videoId: 'video_3', createdAt: new Date('2024-03-02'), updatedAt: new Date('2024-03-02') },
    { reactionId: 'reaction_14', reactionType: 'LIKE', profileId: 'profile_1', videoId: 'video_4', createdAt: new Date('2024-03-06'), updatedAt: new Date('2024-03-06') },
    { reactionId: 'reaction_15', reactionType: 'LIKE', profileId: 'profile_3', videoId: 'video_4', createdAt: new Date('2024-03-07'), updatedAt: new Date('2024-03-07') },
    { reactionId: 'reaction_16', reactionType: 'LIKE', profileId: 'profile_5', videoId: 'video_4', createdAt: new Date('2024-03-08'), updatedAt: new Date('2024-03-08') },
    { reactionId: 'reaction_17', reactionType: 'DISLIKE', profileId: 'profile_4', videoId: 'video_4', createdAt: new Date('2024-03-09'), updatedAt: new Date('2024-03-09') },
    { reactionId: 'reaction_18', reactionType: 'LIKE', profileId: 'profile_1', videoId: 'video_5', createdAt: new Date('2024-03-16'), updatedAt: new Date('2024-03-16') },
    { reactionId: 'reaction_19', reactionType: 'LIKE', profileId: 'profile_2', videoId: 'video_5', createdAt: new Date('2024-03-17'), updatedAt: new Date('2024-03-17') },
    { reactionId: 'reaction_20', reactionType: 'LIKE', profileId: 'profile_4', videoId: 'video_5', createdAt: new Date('2024-03-18'), updatedAt: new Date('2024-03-18') },
    { reactionId: 'reaction_21', reactionType: 'LIKE', profileId: 'profile_5', videoId: 'video_5', createdAt: new Date('2024-03-19'), updatedAt: new Date('2024-03-19') },
    { reactionId: 'reaction_22', reactionType: 'DISLIKE', profileId: 'profile_3', videoId: 'video_5', createdAt: new Date('2024-03-20'), updatedAt: new Date('2024-03-20') },
    { reactionId: 'reaction_23', reactionType: 'LIKE', profileId: 'profile_1', videoId: 'video_6', createdAt: new Date('2024-04-02'), updatedAt: new Date('2024-04-02') },
    { reactionId: 'reaction_24', reactionType: 'LIKE', profileId: 'profile_2', videoId: 'video_6', createdAt: new Date('2024-04-03'), updatedAt: new Date('2024-04-03') },
    { reactionId: 'reaction_25', reactionType: 'LIKE', profileId: 'profile_4', videoId: 'video_6', createdAt: new Date('2024-04-04'), updatedAt: new Date('2024-04-04') },
    { reactionId: 'reaction_26', reactionType: 'DISLIKE', profileId: 'profile_5', videoId: 'video_6', createdAt: new Date('2024-04-05'), updatedAt: new Date('2024-04-05') },
    { reactionId: 'reaction_27', reactionType: 'LIKE', profileId: 'profile_2', videoId: 'video_7', createdAt: new Date('2024-04-11'), updatedAt: new Date('2024-04-11') },
    { reactionId: 'reaction_28', reactionType: 'LIKE', profileId: 'profile_3', videoId: 'video_7', createdAt: new Date('2024-04-12'), updatedAt: new Date('2024-04-12') },
    { reactionId: 'reaction_29', reactionType: 'LIKE', profileId: 'profile_5', videoId: 'video_7', createdAt: new Date('2024-04-13'), updatedAt: new Date('2024-04-13') },
    { reactionId: 'reaction_30', reactionType: 'DISLIKE', profileId: 'profile_4', videoId: 'video_7', createdAt: new Date('2024-04-14'), updatedAt: new Date('2024-04-14') },
    { reactionId: 'reaction_31', reactionType: 'LIKE', profileId: 'profile_1', videoId: 'video_8', createdAt: new Date('2024-04-21'), updatedAt: new Date('2024-04-21') },
    { reactionId: 'reaction_32', reactionType: 'LIKE', profileId: 'profile_2', videoId: 'video_8', createdAt: new Date('2024-04-22'), updatedAt: new Date('2024-04-22') },
    { reactionId: 'reaction_33', reactionType: 'LIKE', profileId: 'profile_3', videoId: 'video_8', createdAt: new Date('2024-04-23'), updatedAt: new Date('2024-04-23') },
    { reactionId: 'reaction_34', reactionType: 'LIKE', profileId: 'profile_1', videoId: 'video_9', createdAt: new Date('2024-05-16'), updatedAt: new Date('2024-05-16') },
    { reactionId: 'reaction_35', reactionType: 'LIKE', profileId: 'profile_2', videoId: 'video_9', createdAt: new Date('2024-05-17'), updatedAt: new Date('2024-05-17') },
    { reactionId: 'reaction_36', reactionType: 'LIKE', profileId: 'profile_3', videoId: 'video_9', createdAt: new Date('2024-05-18'), updatedAt: new Date('2024-05-18') },
    { reactionId: 'reaction_37', reactionType: 'LIKE', profileId: 'profile_4', videoId: 'video_9', createdAt: new Date('2024-05-19'), updatedAt: new Date('2024-05-19') },
    { reactionId: 'reaction_38', reactionType: 'DISLIKE', profileId: 'profile_5', videoId: 'video_9', createdAt: new Date('2024-05-20'), updatedAt: new Date('2024-05-20') },
    { reactionId: 'reaction_39', reactionType: 'LIKE', profileId: 'profile_2', videoId: 'video_10', createdAt: new Date('2024-06-02'), updatedAt: new Date('2024-06-02') },
    { reactionId: 'reaction_40', reactionType: 'LIKE', profileId: 'profile_3', videoId: 'video_10', createdAt: new Date('2024-06-03'), updatedAt: new Date('2024-06-03') },
    { reactionId: 'reaction_41', reactionType: 'LIKE', profileId: 'profile_4', videoId: 'video_10', createdAt: new Date('2024-06-04'), updatedAt: new Date('2024-06-04') },
    { reactionId: 'reaction_42', reactionType: 'DISLIKE', profileId: 'profile_5', videoId: 'video_10', createdAt: new Date('2024-06-05'), updatedAt: new Date('2024-06-05') }
];

type SearchSeed = {
    image: string,
    name: string,
    rating: number,
}

export const search: SearchSeed[] = videos
    .map((video) => ({
        image: video.preview,
        name: video.title,
        rating: video.views,
    }))
    .sort((a, b) => b.rating - a.rating) 