import React from "react";

const CardLoading = () => {
  return (
    <div className="border p-2 grid gap-2 mx-w-36 lg:max-w-56 rounded animate-pulse">
      <div className="min-h-12 lg:min-h-20 bg-blue-50 rounded"></div>
      <div className="p-2 lg:p-3 rounded w-20 bg-blue-50"></div>
      <div className="p-2 lg:p-3 rounded bg-blue-50"></div>
      <div className="p-2 lg:p-3  rounded w-14 bg-blue-50"></div>
      <div>
        <div className="flex items-cente justify-between gap-3">
          <div className="p-2 lg:p-3 rounded w-20 bg-blue-50"></div>
          <div className="p-2 lg:p-3 rounded w-20 bg-blue-50"></div>
        </div>
      </div>
    </div>
  );
};

export default CardLoading;
