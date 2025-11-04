import { User } from "./icons/icons.jsx";

export default function BlogPost({ image, title, url }) {
  return (
    <div className="flex flex-col gap-8">
      <div className="relative">
        <img src={image} alt={title} className="w-full" />
        <div className="absolute bottom-2 left-2 bg-white shadow-md rounded-md text-center px-2 py-1">
          <p className="text-lg font-bold text-gray-800 leading-none">2</p>
          <p className="text-xs font-medium text-green-600">NOV</p>
        </div>
      </div>

      <div className="p-4 border border-gray-200 rounded-md">
        <div className="text-gray-500 text-sm mb-2 flex itesm-center">
          <User></User>By Admin
        </div>
        <h3 className="font-semibold text-gray-800 text-lg mb-2 leading-tight">
          {title}
        </h3>
        <a
          href={url}
          className="text-green-600 font-medium flex items-center gap-1 hover:gap-2 transition-all"
        >
          Read More →
        </a>
      </div>
    </div>
  );
}
