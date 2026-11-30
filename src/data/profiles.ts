import { CodingProfile } from "@/types";

export const profiles: CodingProfile[] = [
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "sadew_dev",
    url: "https://leetcode.com/u/sadew_dev/",
    iconKey: "leetcode",
    // stat: { label: "Problems solved", value: "150+" },
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    handle: "sadewup69",
    url: "https://www.hackerrank.com/profile/sadewup69",
    iconKey: "hackerrank",
  },
  {
    id: "certdirectory",
    platform: "CertDirectory",
    handle: "Certification profile",
    url: "https://certdirectory.io/profile/your-username",
    iconKey: "certdirectory",
  },
];

export function getActiveProfiles(): CodingProfile[] {
  return profiles.filter((p) => !p.url.includes("your-"));
}
