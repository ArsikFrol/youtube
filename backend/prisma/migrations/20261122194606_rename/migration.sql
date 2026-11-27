-- CreateEnum
CREATE TYPE "PlaylistType" AS ENUM ('LIKED', 'WATCH_LATER');

-- CreateTable
CREATE TABLE "playlists" (
    "playlist_id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "type" "PlaylistType" NOT NULL,
    "profile_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "playlists_pkey" PRIMARY KEY ("playlist_id")
);

-- CreateTable
CREATE TABLE "playlist_videos" (
    "added_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "playlist_id" TEXT NOT NULL,
    "video_id" TEXT NOT NULL,

    CONSTRAINT "playlist_videos_pkey" PRIMARY KEY ("playlist_id","video_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "playlists_profile_id_type_key" ON "playlists"("profile_id", "type");

-- CreateIndex
CREATE INDEX "playlist_videos_playlist_id_idx" ON "playlist_videos"("playlist_id");

-- CreateIndex
CREATE INDEX "playlist_videos_video_id_idx" ON "playlist_videos"("video_id");

-- AddForeignKey
ALTER TABLE "playlists" ADD CONSTRAINT "playlists_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("profileId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "playlist_videos" ADD CONSTRAINT "playlist_videos_playlist_id_fkey" FOREIGN KEY ("playlist_id") REFERENCES "playlists"("playlist_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "playlist_videos" ADD CONSTRAINT "playlist_videos_video_id_fkey" FOREIGN KEY ("video_id") REFERENCES "videos"("videoId") ON DELETE CASCADE ON UPDATE CASCADE;
