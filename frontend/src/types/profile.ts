export type Channel = {
    channelId: string;
    channelName: string;
    userName: string;
    subscribers: number;
    description: string;
    logo: string;
}

export type Subscription = {
    channelId: string,
    channelName: string,
    userName: string,
    subscribers: number,
    description: string,
    logo: string,
}

export type GetProfile = {
    userName: string;
    avatar: string;
    profileName: string;

    channel: Channel,
    subscriptions: Subscription[]
}