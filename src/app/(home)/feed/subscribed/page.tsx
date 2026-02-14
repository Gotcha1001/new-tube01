import { HydrateClient, trpc } from "@/trpc/server";
import { DEFAULT_LIMIT } from "@/constants";
import MotionWrapperDelay from "@/app/components1/FramerMotion/MotionWrapperDelay";
import { SubscribedView } from "@/modules/home/ui/views/subscribe-view";

export const dynamic = "force-dynamic";

const Page = async () => {
  void trpc.videos.getManySubscribed.prefetchInfinite({
    limit: DEFAULT_LIMIT,
  });

  return (
    <div className="">
      <MotionWrapperDelay
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        variants={{
          hidden: { opacity: 0, x: -100 },
          visible: { opacity: 1, x: 0 },
        }}
      >
        <HydrateClient>
          <SubscribedView />
        </HydrateClient>
      </MotionWrapperDelay>
    </div>
  );
};

export default Page;
