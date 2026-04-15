import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import * as cheerio from "cheerio";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API Route for News Crawling
  app.get("/api/news", async (req, res) => {
    const { category } = req.query;
    
    const categoryMap: { [key: string]: string } = {
      "세계": "104",
      "정치": "100",
      "경제": "101",
      "보안": "105",
      "IT": "105",
      "사회": "102"
    };

    const categoriesToFetch = category === "All" 
      ? Object.keys(categoryMap) 
      : [category as string];

    try {
      const allNews: any[] = [];
      const now = new Date();
      const timeStr = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
      const dateStr = now.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace(/\.$/, '');

      for (const cat of categoriesToFetch) {
        const catId = categoryMap[cat] || "100";
        const url = `https://news.naver.com/main/main.naver?mode=LSD&mid=shm&sid1=${catId}`;

        const { data } = await axios.get(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
          }
        });
        const $ = cheerio.load(data);

        $('.sh_item').each((i, el) => {
          if (i >= (category === "All" ? 1 : 3)) return; 
          const title = $(el).find('.sh_text_headline').text().trim();
          const link = $(el).find('.sh_text_headline').attr('href');
          const thumbnail = $(el).find('.sh_thumb_link img').attr('src');
          const summary = $(el).find('.sh_text_lede').text().trim();
          
          if (title) {
            allNews.push({
              title,
              link,
              thumbnail: thumbnail || `https://picsum.photos/seed/${cat}${i}/300/500`,
              summary,
              tag: cat,
              timestamp: `${dateStr} ${timeStr}`
            });
          }
        });
      }

      if (allNews.length === 0) {
        for (let i = 0; i < 6; i++) {
          allNews.push({
            title: `[${category}] 최신 뉴스 타이틀 ${i + 1}`,
            link: "#",
            thumbnail: `https://picsum.photos/seed/${category}${i}/300/500`,
            summary: "네이버 뉴스 크롤링 결과가 비어있을 경우 표시되는 샘플 데이터입니다.",
            tag: category === "All" ? "IT" : category,
            timestamp: `${dateStr} ${timeStr}`
          });
        }
      }

      res.json(allNews);
    } catch (error) {
      console.error("Crawling error:", error);
      res.status(500).json({ error: "Failed to fetch news" });
    }
  });

  // API Route for Recruit Crawling (Mocking real structure for demo)
  app.get("/api/recruit", async (req, res) => {
    const { category } = req.query;
    const now = new Date();
    
    // In a real scenario, we'd crawl Saramin or JobKorea. 
    // For this environment, we'll generate realistic data based on the requested categories.
    const companies: any = {
      "국내 대기업": ["Samsung Electronics", "Hyundai Motor", "SK Hynix", "LG Energy Solution", "NAVER", "Kakao"],
      "국내 중견기업": ["NCSoft", "Krafton", "Pearl Abyss", "Woowa Bros", "Coupang", "Toss"],
      "해외 대기업": ["Google", "Apple", "Microsoft", "Amazon", "Meta", "NVIDIA"],
      "해외 중견기업": ["Datadog", "Snowflake", "Cloudflare", "MongoDB", "Unity", "Roblox"]
    };

    const categoriesToFetch = category === "All" ? Object.keys(companies) : [category as string];
    const recruits: any[] = [];

    categoriesToFetch.forEach(cat => {
      const catCompanies = companies[cat] || [];
      catCompanies.forEach((company: string, i: number) => {
        const startDate = new Date();
        startDate.setDate(now.getDate() - Math.floor(Math.random() * 10));
        const endDate = new Date();
        endDate.setDate(now.getDate() + Math.floor(Math.random() * 20) + 5);
        
        const diffTime = Math.abs(endDate.getTime() - now.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        recruits.push({
          company,
          position: i % 2 === 0 ? "Software Engineer" : "Product Designer",
          startDate: startDate.toLocaleDateString('ko-KR', { month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace(/\.$/, ''),
          endDate: endDate.toLocaleDateString('ko-KR', { month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace(/\.$/, ''),
          dDay: `D-${diffDays}`,
          progress: Math.floor(Math.random() * 100),
          tag: cat,
          link: "#"
        });
      });
    });

    res.json(recruits);
  });

  // API Route for Assignments (Mocking data for demo)
  app.get("/api/assignments", async (req, res) => {
    const { category } = req.query;
    const now = new Date();
    
    const assignmentsData: any = {
      "GRAPHICS": [
        { title: "Ray Tracing Implementation", detail: "Implement a basic Whitted-style ray tracer with reflection and refraction.", submission: "Source code (C++) and 4 rendered images.", dDay: 5 },
        { title: "Shader Optimization", detail: "Optimize a complex fragment shader to run at 60fps on mobile hardware.", submission: "GLSL code and performance report.", dDay: 12 }
      ],
      "PHYSICS": [
        { title: "Fluid Solver 2D", detail: "Create a grid-based 2D fluid solver using Navier-Stokes equations.", submission: "Executable and technical documentation.", dDay: 3 },
        { title: "Rigid Body Collision", detail: "Implement impulse-based collision response for convex polyhedra.", submission: "Simulation video and source code.", dDay: 19 }
      ],
      "MATH": [
        { title: "Linear Algebra Proofs", detail: "Prove the properties of Eigenvalues and Eigenvectors in SVD.", submission: "PDF document (LaTeX).", dDay: 7 },
        { title: "Topology Analysis", detail: "Analyze the manifold properties of a given 3D mesh.", submission: "Written report.", dDay: 14 }
      ]
    };

    const categoriesToFetch = category === "All" ? Object.keys(assignmentsData) : [category as string];
    const assignments: any[] = [];

    categoriesToFetch.forEach(cat => {
      const catAssignments = assignmentsData[cat] || [];
      catAssignments.forEach((item: any) => {
        assignments.push({
          ...item,
          subject: cat,
          dDay: `D-${item.dDay}`
        });
      });
    });

    res.json(assignments);
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
