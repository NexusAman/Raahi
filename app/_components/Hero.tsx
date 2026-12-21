"use client";
import { Button } from "@/components/ui/button";
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog";
import { Textarea } from "@/components/ui/textarea";
import { useUser } from "@clerk/nextjs";
import { ArrowDown, Globe2, Landmark, Plane, Send } from "lucide-react";
import { useRouter } from "next/navigation";

const suggestions = [
  {
    title: "Create New Trip",
    icon: <Globe2 className="text-blue-400 group-hover:text-white h-5 w-5" />,
  },
  {
    title: "Inspire me where to go",
    icon: <Plane className="text-green-500 group-hover:text-white h-5 w-5" />,
  },
  {
    title: "Discover Hidden gems",
    icon: (
      <Landmark className="text-orange-500 group-hover:text-white h-5 w-5" />
    ),
  },
  {
    title: "Adventure Destination",
    icon: <Globe2 className="text-yellow-600 group-hover:text-white h-5 w-5" />,
  },
];

const Hero = () => {
  const { isLoaded, isSignedIn } = useUser();
  const router = useRouter();

  const onSend = () => {
    if (!isLoaded) {
      return;
    }

    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }
  };

  return (
    <div className="mt-24 flex items-center justify-center">
      {/* Content */}
      <div className="max-w-3xl w-full text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold">
          Hey, I&apos;m your personal{" "}
          <span className="text-primary">Trip Planner</span>
        </h1>
        <p className="md:text-lg">
          Tell me what you want, and I&apos;ll handle the rest: Flights, Hotels,
          Trip Planner - all in seconds
        </p>

        {/* Input Box */}
        <div className="border rounded-2xl p-4 shadow relative">
          <Textarea
            placeholder="Create a trip for Paris to New York "
            className="w-full h-28 bg-transparent border-none focus-visible:ring-0 shadow-none resize-none"
          />
          <Button
            size={"icon"}
            className={"absolute bottom-6 right-6 cursor-pointer"}
            onClick={() => onSend()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>

        {/* Suggestion List */}
        <div className="flex gap-5">
          {suggestions.map((suggestions, index) => (
            <div
              key={index}
              className="group flex items-center gap-2 border rounded-full p-2 shadow-none hover:bg-primary hover:text-white cursor-pointer"
            >
              {suggestions.icon}
              <h2 className="text-sm group-hover:text-white">
                {suggestions.title}
              </h2>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center flex-col">
          <h2 className="my-7 mt-14 flex gap-2 text-center">
            Not sure where to start? <strong> See how it works</strong>
            <ArrowDown />
          </h2>

          {/* Video Section */}
          <HeroVideoDialog
            className="block w-full dark:hidden [&>button]:w-full"
            animationStyle="from-center"
            videoSrc="https://www.youtube.com/embed/jw2V_8y9ZGo?si=IkUhUdfQYJhy92jV"
            thumbnailSrc="/landing_video_placeholder.png"
            thumbnailAlt="Dummy Video Thumbnail"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
