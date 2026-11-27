export type GetReaction = {
    reactionId: string;
    reactionType: 'LIKE' | 'DISLIKE';
    profileId: string;
    videoId: string;
}