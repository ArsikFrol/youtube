import { GetProfile } from "./profile";

export type GetComment = {
    text: string;
    commentId: string;
    writerId: string;
    videoId: string;
    writer: GetProfile
}