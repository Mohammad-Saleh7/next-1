import React from "react";

export default function page({ params }) {
  return (
    <div>
      <h1>Support</h1>
      <h2>admin id : {params.id}</h2>
    </div>
  );
}
