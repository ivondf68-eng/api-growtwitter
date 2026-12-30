-- DropForeignKey
ALTER TABLE "like" DROP CONSTRAINT "like_id_tweet_fkey";

-- AddForeignKey
ALTER TABLE "like" ADD CONSTRAINT "like_id_tweet_fkey" FOREIGN KEY ("id_tweet") REFERENCES "tweet"("id_tweet") ON DELETE CASCADE ON UPDATE CASCADE;
