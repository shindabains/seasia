// EngagementCard.jsx
import PropTypes from "prop-types";
import * as style from "./primitives/common";

// {`${style.flexGrid.base} mt-10`}

const EngagementCard = ({ icon: Icon, title, highlights }) => {
  return (
    <div className={`${style.flexGrid.item} bg-[#2D67D3]  text-white hover:bg-[#2D67D3]`}>
      <Icon />
      <h5 className="my-2">{title}</h5>
      <ul>
        {highlights.map((item, idx) => (
          <li
            key={idx}
            className={`mb-4  ${
              item.highlight ? "bg-[#1F3555]" : ""
            }`}
          >
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

EngagementCard.propTypes = {
  icon: PropTypes.elementType.isRequired,
  title: PropTypes.string.isRequired,
  highlights: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string.isRequired,
      highlight: PropTypes.bool,
    })
  ).isRequired,
};

export default EngagementCard;
