import { NextResponse } from "next/server";
import { RECRUIT_CATEGORIES } from "@/lib/categories";
import { formatDDay, getTimelinePositionPercent } from "@/lib/timeline";

type RecruitTemplate = {
  company: string;
  position: string;
  startOffsetDays: number;
  endOffsetDays: number;
};

const RECRUIT_CATEGORY_VALUES = RECRUIT_CATEGORIES.filter((item) => item !== "All");

const RECRUITS_BY_CATEGORY: Record<(typeof RECRUIT_CATEGORY_VALUES)[number], RecruitTemplate[]> = {
  "국내 대기업": [
    { company: "Samsung Electronics", position: "Software Engineer", startOffsetDays: 8, endOffsetDays: 23 },
    { company: "Hyundai Motor", position: "Product Designer", startOffsetDays: 12, endOffsetDays: 19 },
    { company: "SK Hynix", position: "Software Engineer", startOffsetDays: 7, endOffsetDays: 24 },
    { company: "LG Energy Solution", position: "Product Designer", startOffsetDays: 10, endOffsetDays: 18 },
    { company: "NAVER", position: "Software Engineer", startOffsetDays: 5, endOffsetDays: 16 },
    { company: "Kakao", position: "Product Designer", startOffsetDays: 9, endOffsetDays: 21 },
  ],
  "국내 중견기업": [
    { company: "NCSoft", position: "Software Engineer", startOffsetDays: 6, endOffsetDays: 20 },
    { company: "Krafton", position: "Product Designer", startOffsetDays: 11, endOffsetDays: 22 },
    { company: "Pearl Abyss", position: "Software Engineer", startOffsetDays: 8, endOffsetDays: 17 },
    { company: "Woowa Bros", position: "Product Designer", startOffsetDays: 7, endOffsetDays: 15 },
    { company: "Coupang", position: "Software Engineer", startOffsetDays: 10, endOffsetDays: 26 },
    { company: "Toss", position: "Product Designer", startOffsetDays: 4, endOffsetDays: 14 },
  ],
  "해외 대기업": [
    { company: "Google", position: "Software Engineer", startOffsetDays: 9, endOffsetDays: 28 },
    { company: "Apple", position: "Product Designer", startOffsetDays: 7, endOffsetDays: 18 },
    { company: "Microsoft", position: "Software Engineer", startOffsetDays: 12, endOffsetDays: 30 },
    { company: "Amazon", position: "Product Designer", startOffsetDays: 6, endOffsetDays: 16 },
    { company: "Meta", position: "Software Engineer", startOffsetDays: 8, endOffsetDays: 25 },
    { company: "NVIDIA", position: "Product Designer", startOffsetDays: 10, endOffsetDays: 27 },
  ],
  "해외 중견기업": [
    { company: "Datadog", position: "Software Engineer", startOffsetDays: 5, endOffsetDays: 17 },
    { company: "Snowflake", position: "Product Designer", startOffsetDays: 9, endOffsetDays: 20 },
    { company: "Cloudflare", position: "Software Engineer", startOffsetDays: 7, endOffsetDays: 19 },
    { company: "MongoDB", position: "Product Designer", startOffsetDays: 11, endOffsetDays: 24 },
    { company: "Unity", position: "Software Engineer", startOffsetDays: 8, endOffsetDays: 22 },
    { company: "Roblox", position: "Product Designer", startOffsetDays: 6, endOffsetDays: 18 },
  ],
};

function getKstToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  const day = Number(parts.find((part) => part.type === "day")?.value);

  return new Date(Date.UTC(year, month - 1, day));
}

function shiftUtcDate(baseDate: Date, dayOffset: number) {
  const shiftedDate = new Date(baseDate);
  shiftedDate.setUTCDate(shiftedDate.getUTCDate() + dayOffset);
  return shiftedDate;
}

function formatMonthDay(date: Date) {
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${month}.${day}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? "All";
  const today = getKstToday();

  const categoriesToFetch =
    category === "All"
      ? [...RECRUIT_CATEGORY_VALUES]
      : RECRUIT_CATEGORY_VALUES.includes(category as (typeof RECRUIT_CATEGORY_VALUES)[number])
        ? [category as (typeof RECRUIT_CATEGORY_VALUES)[number]]
        : ["해외 대기업"];

  const recruits: Array<{
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    dDay: string;
    progress: number;
    tag: string;
    link: string;
  }> = [];

  categoriesToFetch.forEach((cat) => {
    RECRUITS_BY_CATEGORY[cat].forEach((item) => {
      const startDate = shiftUtcDate(today, -item.startOffsetDays);
      const endDate = shiftUtcDate(today, item.endOffsetDays);

      recruits.push({
        company: item.company,
        position: item.position,
        startDate: formatMonthDay(startDate),
        endDate: formatMonthDay(endDate),
        dDay: formatDDay(endDate, today),
        progress: getTimelinePositionPercent(today, startDate, endDate),
        tag: cat,
        link: "#",
      });
    });
  });

  return NextResponse.json(recruits);
}
