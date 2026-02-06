export const formatNumber = (num) => {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(num);
};

export const timeAgo = (dateString) => {
  const now = new Date();
  const publishedDate = new Date(dateString);

  const diffInMs = now - publishedDate;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays < 1) return "Today";
  if (diffInDays === 1) return "1 day ago";
  if (diffInDays === 7) return "1 week ago";
  if (diffInDays < 30) return `${diffInDays} days ago`;

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths === 1) return "1 month ago";
  if (diffInMonths < 12) return `${diffInMonths} months ago`;

  const diffInYears = Math.floor(diffInMonths / 12);
  if (diffInYears === 1) return "1 year ago";
  return `${diffInYears} years ago`;
};
