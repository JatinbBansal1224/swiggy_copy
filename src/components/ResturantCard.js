import { CDN_URL  } from "../utils/constant";
const ResturantCard = (props) => {
  const { resData } = props;
  const {
    cloudinaryImageId,
    name,
    avgRating,
    cuisines,
    costForTwo,
    deliveryTime,
  } = resData?.info;
  return (
    <div className="res-card">
      <img className="res-logo" src={CDN_URL+cloudinaryImageId} alt="photo" />
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{avgRating}</h4>
      <h4>{resData.info.sla.deliveryTime} Min</h4>
      <h4>{costForTwo}</h4>
    </div>
  );
};

export default ResturantCard;
