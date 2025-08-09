import { cn } from "@/lib/utils";
import { Marquee } from "@/components/magicui/marquee";

const reviews = [
  {
    name: "Jack Robinson",
    username: "@jackrobinson",
    body: "Thanks to JobJungle, I landed a frontend developer role within two weeks of applying. The process was super smooth!",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill Morgan",
    username: "@jillmorgan",
    body: "I was struggling to find remote jobs until I found JobJungle. Now I’m working as a UI/UX designer at a startup I love!",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John Carter",
    username: "@johncarter",
    body: "JobJungle connected me with the perfect backend role. The alerts and recommendations were spot on!",
    img: "https://avatar.vercel.sh/john",
  },
  {
    name: "Jane Lee",
    username: "@janelee",
    body: "I used JobJungle to find a product manager position and got hired in just 10 days. Highly recommend!",
    img: "https://avatar.vercel.sh/jane",
  },
  {
    name: "Jenny Park",
    username: "@jennypark",
    body: "From applying to interview scheduling, JobJungle made the entire process seamless. Now I'm a full-stack dev!",
    img: "https://avatar.vercel.sh/jenny",
  },
  {
    name: "James Allen",
    username: "@jamesallen",
    body: "I love how personalized JobJungle is. I found a job that fits my skills and goals perfectly.",
    img: "https://avatar.vercel.sh/james",
  },
];


const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string;
  name: string;
  username: string;
  body: string;
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  );
};

export function SuccessStories() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>
  );
}
