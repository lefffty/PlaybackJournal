export const formatAverageRating = (rating) => {
    if (rating === "-" || rating == null) return "-";
    return Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(rating);
};