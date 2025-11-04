export default function Blog({ title, content, tags }) {
  return (
    <article className="max-w-4xl mx-auto py-16 px-6">
      <h1 className="text-4xl font-abhaya-semibold text-green-800 mb-6">
        {title}
      </h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tags?.map((tag, i) => (
          <span
            key={i}
            className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Blog content */}
      <div className="text-gray-700 leading-relaxed space-y-4 font-montserrat-regular text-[18px]">
        {content.split("\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  );
}
