
import React from "react";
export default ({ vm }) => {
  //selectors
  const page = vm.selectors.currentPage();
  return (
    <>
      <div className="d-flex flex-column flex-fill align-items-stretch fs-2 p-2 text-center">
        {page === "HOME" && (
          <h1>Jeu de Bataille de Frida et son papa</h1>
        )}
      </div>
    </>
  );
};
