function ResourceTag({ type, title, discount }) {
  const colorMap = {
    Article: "bg-yellow-300 text-gray-800",
    Video: "bg-purple-300 text-gray-800",
    Course: "bg-green-300 text-gray-800",
  };

  return (
    <div className="flex items-center gap-2">
      <span
        className={`text-xs font-medium px-2 py-0.5 rounded ${
          colorMap[type] || ""
        }`}
      >
        {type}
      </span>
      {discount && (
        <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded">
          {discount}
        </span>
      )}
      <a
        href="#"
        className="font-medium text-blue-700 hover:underline text-sm"
        target="_blank"
        rel="noopener noreferrer"
      >
        {title}
      </a>
    </div>
  );
}
export default ResourceTag;
