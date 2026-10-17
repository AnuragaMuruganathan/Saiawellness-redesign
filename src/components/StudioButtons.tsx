import Button from "@/components/Button";
import { ArrowIcon } from "@/components/icons";
import { studios } from "@/data/site";

type Props = {
  tone?: "light" | "dark";
  withGym?: boolean;
  className?: string;
};

export default function StudioButtons({ tone = "dark", withGym = false, className = "" }: Props) {
  const variant = tone === "light" ? "ghost-light" : "outline";
  // 2×2 on phones so no studio is left alone on a row; one line from sm up.
  return (
    <div className={`grid grid-cols-2 gap-2 sm:flex sm:flex-wrap ${className}`}>
      {studios.map((s) => (
        <Button key={s.name} href={s.booking} variant={variant}>
          <span className="sr-only">Book at </span>
          {s.name}
          <ArrowIcon className="size-3.5 -rotate-45" />
        </Button>
      ))}
      {withGym && (
        <Button href="/gym" variant={tone === "light" ? "light" : "solid"}>
          Gym
        </Button>
      )}
    </div>
  );
}
