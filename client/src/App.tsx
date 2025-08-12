import { useEffect, useState } from "react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Separator } from "@/components/ui/separator";
import api from "@/lib/api";
import type { ApiResponse } from "@/types/api";
import type { Content } from "@/types/content";
import Hero from "@/components/blocks/Hero";
import Contact from "@/components/blocks/Contact";

const App = () => {
  const [content, setContent] = useState<Content[] | []>([]);

  useEffect(() => {
    const getContent = async () => {
      const { data } = await api.get<ApiResponse<Content[]>>("/content");
      setContent(data?.data || []);
    };

    getContent();
  }, []);

  return (
    <div>
      <Navbar />
      <Separator />

      <Hero content={content[0]} />
      <Contact content={content[1]} />

      <Footer />
    </div>
  );
};

export default App;
