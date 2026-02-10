import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Layout } from "@/components/Layout";
import { HeroFeature } from "@/components/HeroFeature";
import { ArticleCard } from "@/components/ArticleCard";
import { Newsletter } from "@/components/Newsletter";
import { Sidebar } from "@/components/Sidebar";
import { AdSpot } from "@/components/AdSpot";
import { ArticleService, Article } from "@/services/ArticleService";
import { QuizFlow } from "@/components/QuizFlow";

const Index = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ArticleService.getArticles({ page: 1, limit: 12 })
      .then((articles) => setArticles(articles || []))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, []);

  const marketsArticles = articles.slice(0, 4);
  const investmentsArticles = articles.slice(4, 8);
  const economyArticles = articles.slice(8, 12);

  return (
    <Layout>
      <SEO
        title="Investment Personality Quiz"
        description="Discover your investor profile in less than 2 minutes."
      />

      <div className="container min-h-[80vh] flex flex-col justify-center py-12">

        {/* Header Ad */}
        <div className="mb-8 flex justify-center">
          <AdSpot position="header" zoneId="{{REVIVE_ZONE_HEADER}}" className="rounded overflow-hidden" />
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
            What Type of Investor Are You?
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take our free 60-second assessment to find out the best strategy for your financial goals.
          </p>
        </div>

        <div className="mb-12">
          <QuizFlow />
        </div>

        {/* Footer Ad */}
        <div className="mt-8 flex justify-center">
          <AdSpot position="in-content" zoneId="{{REVIVE_ZONE_INARTICLE_1}}" className="w-full max-w-[728px] rounded overflow-hidden" />
        </div>
      </div>
    </Layout>
  );
};

export default Index;
