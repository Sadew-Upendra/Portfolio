import {
  SiLeetcode,
  SiHackerrank,
  SiCredly,
  SiKaggle,
  SiCodeforces,
  SiCodechef,
  SiGeeksforgeeks,
} from "react-icons/si";
import { Globe } from "lucide-react";
import { ProfileIconKey } from "@/types";

function CertDirectoryIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="28" height="28" rx="6.5" fill="#5390D0" />
      <path
        d="M21.4 11.6C20.2 9.7 17.8 9.2 15.1 9.9C11.5 10.9 9.2 14.3 9.9 17.7C10.6 21 14 22.8 17.6 21.8C19.6 21.2 21.2 19.9 21.9 18.3C22.2 17.6 21.5 17 20.8 17.3C19.6 17.9 18.2 18.2 16.9 18C15.1 17.7 14 16.4 14.3 14.9C14.6 13.4 16.3 12.6 18.3 12.8C19.3 12.9 20.3 13.2 21 13.5C21.6 13.8 22 12.6 21.4 11.6Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

const iconConfig: Record<
  ProfileIconKey,
  { Icon: React.ComponentType<any>; color?: string }
> = {
  leetcode: { Icon: SiLeetcode, color: "#FFA116" },
  hackerrank: { Icon: SiHackerrank, color: "#00EA64" },
  certdirectory: { Icon: CertDirectoryIcon },
  credly: { Icon: SiCredly, color: "#FF6B00" },
  kaggle: { Icon: SiKaggle, color: "#20BEFF" },
  codeforces: { Icon: SiCodeforces, color: "#1F8ACB" },
  codechef: { Icon: SiCodechef, color: "#D09B5A" },
  geeksforgeeks: { Icon: SiGeeksforgeeks, color: "#2F8D46" },
};

export function ProfileIcon({
  iconKey,
  size = 20,
  className,
}: {
  iconKey: ProfileIconKey;
  size?: number;
  className?: string;
}) {
  const entry = iconConfig[iconKey] ?? { Icon: Globe, color: "#94A3B8" };
  const { Icon, color } = entry;

  return <Icon size={size} color={color} className={className} />;
}
