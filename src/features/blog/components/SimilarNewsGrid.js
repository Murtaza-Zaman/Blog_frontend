import SimilarNewsCard from "./SimilarNewsCard";
export default function SimilarNewsGrid({ cards = [], className = "" }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-5 ${className}`}>
      {cards.map((card, index) => (
        <SimilarNewsCard key={index} {...card} />
      ))}
    </div>
  );
}