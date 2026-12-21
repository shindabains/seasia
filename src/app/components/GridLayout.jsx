import React from "react";
import PropTypes from "prop-types";
import { grid } from "./primitives/common";

const GridLayout = ({ children }) => {
  return <div className={grid.base}>{children}</div>;
};

GridLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default GridLayout;
