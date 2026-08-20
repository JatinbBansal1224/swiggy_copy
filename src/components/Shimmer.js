// ? Made using AI
const Shimmer = () => {
    return (
        <div className="shimmer-container" role="status" aria-label="Loading restaurants">
      {Array.from({ length: 8 }, (_, index) => (
          <div className="shimmer-cards" key={index}>
          <div className="shimmer-block shimmer-image" />
          <div className="shimmer-block shimmer-title" />
          <div className="shimmer-details">
            <div className="shimmer-block shimmer-rating" />
            <div className="shimmer-block shimmer-delivery" />
          </div>
          <div className="shimmer-block shimmer-cuisine" />
        </div>
      ))}
    </div>
  );
};

export default Shimmer;