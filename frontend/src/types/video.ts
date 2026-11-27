import { Channel } from "./profile";

export type TNotification = 'ALL' | 'PERSONALIZED' | 'NONE'

export type Video = {
    videoId: string;
    creatorId: string;

    preview: string;
    title: string;
    description: string;
    views: number;

    createdAt: Date;
}

export type GetVideo = Video & {
    creator: {
        channelId: string,
        userName: string,
        channelName: string,
        subscribers: number
    },

    reaction: 'LIKE' | 'DISLIKE' | null,

    subscription: {
        isSubscribed: boolean,
        notification: TNotification,
        subscriptionId: string
    }
}

export type LikedVideo = {
    videoId: string,
    title: string,
    description: string,

    preview: string,
    views: number,
    isSubscribed: boolean,

    creator: Channel,
    addedAt: Date,
    createdAt: Date;
}

export type HistoryVideo = {
    videoId: string,
    title: string,
    description: string,

    preview: string,
    views: number,

    creator: Channel,
    isSubscribed: boolean,
    addedAt: Date,

    createdAt: Date;
}