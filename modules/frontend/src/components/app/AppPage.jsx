import { Card } from "../card/Card.jsx";
import React from "react";
import { Battle } from '../battle/Battle.jsx'
export default ({ vm }) => {
  //selectors
  const page = vm.selectors.currentPage();
  return (
    <>
      <div className="vstack">
        {page === "HOME" && (
          <Battle/>
        )}
      </div>
    </>
  );
};
