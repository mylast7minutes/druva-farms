import { useParams } from "react-router-dom";
import { blogs } from "./blogData";
import Blog from "../components/Blog";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function BlogPage() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <p className="text-center mt-20">Blog not found.</p>;
  }

  return (
    <main className="bg-white min-h-screen">
      <Header />
      <div className="h-32"></div>
      <Blog title={blog.title} content={blog.content} tags={blog.tags} />
      <Footer />
    </main>
  );
}
