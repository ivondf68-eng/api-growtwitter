-- DropForeignKey
ALTER TABLE "tweet" DROP CONSTRAINT "tweet_id_tweet_pai_fkey";

-- AddForeignKey
ALTER TABLE "tweet" ADD CONSTRAINT "tweet_id_tweet_pai_fkey" FOREIGN KEY ("id_tweet_pai") REFERENCES "tweet"("id_tweet") ON DELETE CASCADE ON UPDATE CASCADE;
